'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getProducts() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getProduct(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createProduct(data: {
  name: string;
  description?: string;
  price: number;
  delivery_format?: string;
  questions_allowed?: number;
  delivery_deadline_hours?: number;
  is_subscription?: boolean;
  billing_cycle?: string;
}) {
  const supabase = await createClient();
  
  const { data: product, error } = await supabase
    .from('products')
    .insert({
      ...data,
      is_active: true,
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/products');
  return product;
}

export async function updateProduct(id: string, data: Partial<{
  name: string;
  description: string;
  price: number;
  delivery_format: string;
  questions_allowed: number;
  delivery_deadline_hours: number;
  is_active: boolean;
  is_subscription: boolean;
  billing_cycle: string;
}>) {
  const supabase = await createClient();
  
  const { data: product, error } = await supabase
    .from('products')
    // @ts-ignore - Supabase type inference issue
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/products');
  return product;
}

export async function toggleProductStatus(id: string, isActive: boolean) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('products')
    // @ts-ignore - Supabase type inference issue
    .update({ is_active: isActive })
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/products');
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/products');
}
