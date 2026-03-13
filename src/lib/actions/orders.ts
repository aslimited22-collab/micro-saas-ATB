'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { createDeliveryTask, updateCustomerStatus, logActivity } from '@/lib/services/automation.service';

export async function getOrders() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number),
      product:products(id, name, price),
      assigned_operator:admin_profiles(id, full_name)
    `)
    .order('order_date', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getOrder(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      customer:customers(*),
      product:products(*),
      assigned_operator:admin_profiles(id, full_name, email),
      readings(*),
      notes(*, created_by:admin_profiles(full_name))
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createOrder(data: {
  customer_id: string;
  product_id: string;
  amount: number;
  assigned_operator_id?: string;
  notes?: string;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: order, error } = await supabase
    .from('orders')
    .insert({
      ...data,
      status: 'pending',
      payment_status: 'pending',
      order_date: new Date().toISOString(),
      assigned_operator_id: data.assigned_operator_id || user?.id,
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  // Log activity
  await logActivity('order_created', 'orders', (order as any).id, { customer_id: data.customer_id });
  
  revalidatePath('/dashboard/orders');
  revalidatePath(`/dashboard/customers/${data.customer_id}`);
  return order;
}

export async function updateOrderStatus(id: string, status: string) {
  const supabase = await createClient();
  
  const { data: order, error } = await supabase
    .from('orders')
    // @ts-ignore - Supabase type inference issue
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  // Update customer status
  const orderData = order as any;
  if (orderData.customer_id) {
    await updateCustomerStatus(orderData.customer_id);
  }
  
  // Log activity
  await logActivity('order_status_updated', 'orders', id, { new_status: status });
  
  revalidatePath('/dashboard/orders');
  revalidatePath(`/dashboard/orders/${id}`);
  return order;
}

export async function markOrderPaid(id: string) {
  const supabase = await createClient();
  
  const { data: order, error } = await supabase
    .from('orders')
    // @ts-ignore - Supabase type inference issue
    .update({
      payment_status: 'paid',
      paid_date: new Date().toISOString(),
      status: 'paid',
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  // Auto-create delivery task
  const orderData = order as any;
  if (orderData.customer_id) {
    await createDeliveryTask(id, orderData.customer_id);
    await updateCustomerStatus(orderData.customer_id);
  }
  
  // Log activity
  await logActivity('order_paid', 'orders', id);
  
  revalidatePath('/dashboard/orders');
  revalidatePath(`/dashboard/orders/${id}`);
  return order;
}

export async function markOrderDelivered(id: string) {
  const supabase = await createClient();
  
  const { data: order, error } = await supabase
    .from('orders')
    // @ts-ignore - Supabase type inference issue
    .update({
      status: 'delivered',
      delivery_status: 'delivered',
      completion_date: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  // Update customer status
  const orderData = order as any;
  if (orderData.customer_id) {
    await updateCustomerStatus(orderData.customer_id);
  }
  
  // Log activity
  await logActivity('order_delivered', 'orders', id);
  
  revalidatePath('/dashboard/orders');
  revalidatePath(`/dashboard/orders/${id}`);
  return order;
}

export async function updateOrder(id: string, data: Partial<{
  status: string;
  payment_status: string;
  delivery_status: string;
  notes: string;
  assigned_operator_id: string;
}>) {
  const supabase = await createClient();
  
  const { data: order, error } = await supabase
    .from('orders')
    // @ts-ignore - Supabase type inference issue
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/orders');
  revalidatePath(`/dashboard/orders/${id}`);
  return order;
}

export async function deleteOrder(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/orders');
}

export async function addOrderNote(orderId: string, content: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('notes')
    .insert({
      order_id: orderId,
      content,
      created_by: user.id,
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath(`/dashboard/orders/${orderId}`);
  return data;
}
