'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getSubscriptions() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('subscriptions')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number, email),
      product:products(id, name, price),
      assigned_operator:admin_profiles(id, full_name)
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getSubscription(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('subscriptions')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number, email),
      product:products(id, name, price, billing_cycle),
      assigned_operator:admin_profiles(id, full_name)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createSubscription(formData: FormData) {
  const supabase = await createClient();
  
  const customerId = formData.get('customer_id') as string;
  const productId = formData.get('product_id') as string;
  const startDate = formData.get('start_date') as string;
  const billingCycle = formData.get('billing_cycle') as string;
  
  // Calculate renewal date based on billing cycle
  const start = new Date(startDate);
  const renewal = new Date(start);
  if (billingCycle === 'monthly') {
    renewal.setMonth(renewal.getMonth() + 1);
  } else if (billingCycle === 'weekly') {
    renewal.setDate(renewal.getDate() + 7);
  }

  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      customer_id: customerId,
      product_id: productId,
      start_date: startDate,
      renewal_date: renewal.toISOString(),
      billing_cycle: billingCycle,
      status: 'active',
    } as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/subscriptions');
  return data;
}

export async function updateSubscriptionStatus(id: string, status: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('subscriptions')
    // @ts-ignore
    .update({ status })
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/subscriptions');
}

export async function renewSubscription(id: string) {
  const supabase = await createClient();
  
  // Get current subscription
  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('billing_cycle, renewal_date')
    .eq('id', id)
    .single();

  if (!subscription) throw new Error('Subscription not found');

  // Calculate new renewal date
  const subData = subscription as any;
  const currentRenewal = new Date(subData.renewal_date);
  const newRenewal = new Date(currentRenewal);
  
  if (subData.billing_cycle === 'monthly') {
    newRenewal.setMonth(newRenewal.getMonth() + 1);
  } else if (subData.billing_cycle === 'weekly') {
    newRenewal.setDate(newRenewal.getDate() + 7);
  }

  const { error } = await supabase
    .from('subscriptions')
    // @ts-ignore
    .update({ 
      renewal_date: newRenewal.toISOString(),
      status: 'active'
    })
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/subscriptions');
}
