'use server';

import { createClient } from '@/lib/supabase/server';
import { USER_ROLES } from '@/lib/constants/enums';

export async function getCurrentUser() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    return null;
  }

  // Get admin profile with role
  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile;
}

export async function hasPermission(requiredRole: string): Promise<boolean> {
  const user = await getCurrentUser();
  
  if (!user) return false;

  const roleHierarchy = {
    [USER_ROLES.SUPER_ADMIN]: 3,
    [USER_ROLES.OPERATOR]: 2,
    [USER_ROLES.SUPPORT]: 1,
  };

  const userData = user as any;
  const userLevel = roleHierarchy[userData.role as keyof typeof roleHierarchy] || 0;
  const requiredLevel = roleHierarchy[requiredRole as keyof typeof roleHierarchy] || 0;

  return userLevel >= requiredLevel;
}

export async function canManageUsers(): Promise<boolean> {
  return hasPermission(USER_ROLES.SUPER_ADMIN);
}

export async function canManageOrders(): Promise<boolean> {
  return hasPermission(USER_ROLES.OPERATOR);
}

export async function canViewReports(): Promise<boolean> {
  return hasPermission(USER_ROLES.OPERATOR);
}

export async function canDeleteData(): Promise<boolean> {
  return hasPermission(USER_ROLES.SUPER_ADMIN);
}

/**
 * Check if user can modify a specific resource
 * Super admins can modify anything
 * Operators can only modify their own assignments
 */
export async function canModifyResource(resourceOwnerId: string | null): Promise<boolean> {
  const user = await getCurrentUser();
  
  if (!user) return false;
  
  const userData = user as any;
  
  // Super admins can modify anything
  if (userData.role === USER_ROLES.SUPER_ADMIN) return true;
  
  // Operators can modify their own resources
  if (userData.role === USER_ROLES.OPERATOR && resourceOwnerId === userData.id) return true;
  
  // Support can't modify
  return false;
}
