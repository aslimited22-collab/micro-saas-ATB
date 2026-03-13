'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getTasks() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('tasks')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number),
      order:orders(id, product:products(name)),
      assigned_to:admin_profiles!tasks_assigned_to_fkey(id, full_name),
      created_by:admin_profiles!tasks_created_by_fkey(id, full_name)
    `)
    .order('due_date', { ascending: true, nullsFirst: false });

  if (error) throw error;
  return data;
}

export async function getTask(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('tasks')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number),
      order:orders(id, product:products(name)),
      assigned_to:admin_profiles!tasks_assigned_to_fkey(id, full_name),
      created_by:admin_profiles!tasks_created_by_fkey(id, full_name)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createTask(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const taskData = {
    customer_id: formData.get('customer_id') as string | null,
    order_id: formData.get('order_id') as string | null,
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    task_type: formData.get('task_type') as string,
    priority: formData.get('priority') as string,
    due_date: formData.get('due_date') as string | null,
    assigned_to: formData.get('assigned_to') as string | null,
    created_by: user?.id,
    status: 'pending',
  };

  const { data, error } = await supabase
    .from('tasks')
    .insert(taskData as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/tasks');
  return data;
}

export async function updateTask(id: string, updates: any) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('tasks')
    // @ts-ignore
    .update(updates)
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/tasks');
}

export async function completeTask(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('tasks')
    // @ts-ignore
    .update({ 
      status: 'completed',
      completed_at: new Date().toISOString()
    })
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/tasks');
}

export async function deleteTask(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/tasks');
}
