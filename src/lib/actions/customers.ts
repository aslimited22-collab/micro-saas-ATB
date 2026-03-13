'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getCustomers() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('customers')
    .select(`
      *,
      assigned_operator:admin_profiles(id, full_name)
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getCustomer(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('customers')
    .select(`
      *,
      assigned_operator:admin_profiles(id, full_name, email),
      orders(*, product:products(name)),
      subscriptions(*, product:products(name)),
      readings(*),
      notes(*, created_by:admin_profiles(full_name))
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createCustomer(data: {
  full_name: string;
  whatsapp_number: string;
  email?: string;
  birth_date?: string;
  source?: string;
  tags?: string[];
  assigned_operator_id?: string;
}) {
  const supabase = await createClient();
  
  const { data: customer, error } = await supabase
    .from('customers')
    .insert({
      ...data,
      status: 'new_lead' as any,
      last_contact_date: new Date().toISOString(),
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/customers');
  return customer;
}

export async function updateCustomer(id: string, data: Partial<{
  full_name: string;
  whatsapp_number: string;
  email: string;
  birth_date: string;
  source: string;
  status: string;
  tags: string[];
  assigned_operator_id: string;
  is_vip: boolean;
}>) {
  const supabase = await createClient();
  
  const { data: customer, error } = await supabase
    .from('customers')
    // @ts-ignore - Supabase type inference issue with complex updates
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/customers');
  revalidatePath(`/dashboard/customers/${id}`);
  return customer;
}

export async function deleteCustomer(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('customers')
    .delete()
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/customers');
}

export async function addCustomerNote(customerId: string, content: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('notes')
    .insert({
      customer_id: customerId,
      content,
      created_by: user.id,
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath(`/dashboard/customers/${customerId}`);
  return data;
}
