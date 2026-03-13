'use server';

import { createClient } from '@/lib/supabase/server';

/**
 * Automation Service
 * Handles automated workflows and triggers
 */

/**
 * Auto-create follow-up task when order is paid
 */
export async function createDeliveryTask(orderId: string, customerId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: order } = await supabase
    .from('orders')
    .select('*, product:products(name, delivery_deadline_hours)')
    .eq('id', orderId)
    .single();

  if (!order) return;

  // Calculate due date based on product delivery deadline
  const orderData = order as any;
  const dueDate = new Date();
  if (orderData.product?.delivery_deadline_hours) {
    dueDate.setHours(dueDate.getHours() + orderData.product.delivery_deadline_hours);
  } else {
    dueDate.setHours(dueDate.getHours() + 24); // Default 24 hours
  }

  await supabase.from('tasks').insert({
    customer_id: customerId,
    order_id: orderId,
    title: `Entregar leitura: ${orderData.product?.name}`,
    description: 'Pedido pago - preparar e enviar leitura',
    task_type: 'delivery',
    priority: 'high',
    due_date: dueDate.toISOString(),
    assigned_to: orderData.assigned_operator_id,
    created_by: user?.id,
    status: 'pending',
  } as any);
}

/**
 * Auto-create renewal reminder task for subscriptions
 */
export async function createRenewalReminderTask(subscriptionId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*, customer:customers(id, full_name), product:products(name)')
    .eq('id', subscriptionId)
    .single();

  if (!subscription) return;

  // Create reminder 7 days before renewal
  const subData = subscription as any;
  const reminderDate = new Date(subData.renewal_date);
  reminderDate.setDate(reminderDate.getDate() - 7);

  await supabase.from('tasks').insert({
    customer_id: subData.customer_id,
    title: `Lembrete de renovação: ${subData.customer?.full_name}`,
    description: `Plano ${subData.product?.name} renova em 7 dias`,
    task_type: 'renewal_reminder',
    priority: 'medium',
    due_date: reminderDate.toISOString(),
    assigned_to: subData.assigned_operator_id,
    created_by: user?.id,
    status: 'pending',
  } as any);
}

/**
 * Auto-update customer status based on activity
 */
export async function updateCustomerStatus(customerId: string) {
  const supabase = await createClient();

  // Get customer orders and subscriptions
  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .eq('customer_id', customerId)
    .eq('payment_status', 'paid');

  const { data: subscriptions } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('customer_id', customerId)
    .eq('status', 'active');

  let newStatus = 'new_lead';

  if (subscriptions && subscriptions.length > 0) {
    newStatus = 'subscription_active';
  } else if (orders && orders.length > 0) {
    // Check last order delivery
    const lastOrder = orders[orders.length - 1] as any;
    if (lastOrder.status === 'delivered') {
      newStatus = 'delivered';
    } else if (lastOrder.payment_status === 'paid') {
      newStatus = 'paid';
    }
  }

  await supabase
    .from('customers')
    // @ts-ignore
    .update({ 
      status: newStatus,
      last_contact_date: new Date().toISOString()
    })
    .eq('id', customerId);
}

/**
 * Detect and flag at-risk customers
 */
export async function flagAtRiskCustomers() {
  const supabase = await createClient();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Find active customers with no recent contact
  const { data: atRiskCustomers } = await supabase
    .from('customers')
    .select('id, full_name, assigned_operator_id')
    .eq('status', 'subscription_active')
    .lt('last_contact_date', thirtyDaysAgo.toISOString());

  if (!atRiskCustomers || atRiskCustomers.length === 0) return;

  // Create reactivation tasks
  const tasks = atRiskCustomers.map((customer: any) => ({
    customer_id: customer.id,
    title: `Reengajar cliente: ${customer.full_name}`,
    description: 'Cliente ativo sem contato recente - risco de churn',
    task_type: 'reactivation',
    priority: 'high',
    due_date: new Date().toISOString(),
    assigned_to: customer.assigned_operator_id,
    status: 'pending',
  }));

  await supabase.from('tasks').insert(tasks as any);

  return atRiskCustomers.length;
}

/**
 * Log activity for audit trail
 */
export async function logActivity(
  action: string,
  entityType: string,
  entityId: string,
  details?: any
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  await supabase.from('activity_log').insert({
    user_id: user?.id,
    action,
    entity_type: entityType,
    entity_id: entityId,
    details,
  } as any);
}
