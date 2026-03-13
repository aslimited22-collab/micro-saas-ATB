'use server';

import { createClient } from '@/lib/supabase/server';

export async function getDashboardStats() {
  const supabase = await createClient();
  
  // Get total customers
  const { count: totalCustomers } = await supabase
    .from('customers')
    .select('*', { count: 'exact', head: true });

  // Get active subscriptions
  const { count: activeSubscriptions } = await supabase
    .from('subscriptions')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active');

  // Get pending orders
  const { count: pendingOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .in('status', ['pending', 'awaiting_payment', 'paid', 'in_progress']);

  // Get pending deliveries
  const { count: pendingDeliveries } = await supabase
    .from('readings')
    .select('*', { count: 'exact', head: true })
    .in('status', ['pending', 'generating', 'generated', 'reviewed']);

  // Get new leads (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const { count: newLeads } = await supabase
    .from('customers')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', sevenDaysAgo.toISOString());

  // Get monthly revenue (current month)
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const { data: monthlyOrders } = await supabase
    .from('orders')
    .select('amount')
    .eq('payment_status', 'paid')
    .gte('paid_date', startOfMonth.toISOString());

  const monthlyRevenue = monthlyOrders?.reduce((sum, order) => sum + Number((order as any).amount), 0) || 0;

  return {
    totalCustomers: totalCustomers || 0,
    activeSubscriptions: activeSubscriptions || 0,
    pendingOrders: pendingOrders || 0,
    pendingDeliveries: pendingDeliveries || 0,
    newLeads: newLeads || 0,
    monthlyRevenue,
  };
}

export async function getRevenueByPeriod(startDate: string, endDate: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('orders')
    .select('amount, paid_date, product:products(name)')
    .eq('payment_status', 'paid')
    .gte('paid_date', startDate)
    .lte('paid_date', endDate)
    .order('paid_date', { ascending: true });

  if (error) throw error;

  return data || [];
}

export async function getSubscriptionStats() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('subscriptions')
    .select('status, product:products(name)');

  if (error) throw error;

  // Group by status
  const stats = data?.reduce((acc: any, sub: any) => {
    acc[sub.status] = (acc[sub.status] || 0) + 1;
    return acc;
  }, {});

  return stats || {};
}

export async function getTopProducts(limit = 10) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('orders')
    .select('product_id, product:products(name), amount')
    .eq('payment_status', 'paid');

  if (error) throw error;

  // Group by product and count
  const productStats = data?.reduce((acc: any, order: any) => {
    const productId = order.product_id;
    if (!acc[productId]) {
      acc[productId] = {
        name: order.product?.name,
        count: 0,
        revenue: 0,
      };
    }
    acc[productId].count++;
    acc[productId].revenue += Number(order.amount);
    return acc;
  }, {});

  // Convert to array and sort by count
  return Object.values(productStats || {})
    .sort((a: any, b: any) => b.count - a.count)
    .slice(0, limit);
}

export async function getOperatorProductivity() {
  const supabase = await createClient();
  
  const { data: operators } = await supabase
    .from('admin_profiles')
    .select('id, full_name, role');

  if (!operators) return [];

  const stats = await Promise.all(
    operators.map(async (operator) => {
      const op = operator as any;
      // Count assigned customers
      const { count: customersCount } = await supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('assigned_operator_id', op.id);

      // Count completed orders
      const { count: ordersCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .eq('assigned_operator_id', op.id)
        .eq('status', 'delivered');

      // Count delivered readings
      const { count: readingsCount } = await supabase
        .from('readings')
        .select('*', { count: 'exact', head: true })
        .eq('assigned_operator_id', op.id)
        .eq('status', 'delivered');

      return {
        operator: op.full_name,
        role: op.role,
        customersAssigned: customersCount || 0,
        ordersCompleted: ordersCount || 0,
        readingsDelivered: readingsCount || 0,
      };
    })
  );

  return stats;
}

export async function getCustomerChurnAnalysis() {
  const supabase = await createClient();
  
  // Get customers with no activity in last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data: inactiveCustomers } = await supabase
    .from('customers')
    .select('id, full_name, last_contact_date, status')
    .or(`last_contact_date.lt.${thirtyDaysAgo.toISOString()},last_contact_date.is.null`)
    .not('status', 'eq', 'inactive');

  // Calculate churn rate (placeholder logic)
  const { count: totalCustomers } = await supabase
    .from('customers')
    .select('*', { count: 'exact', head: true });

  const churnRate = totalCustomers && inactiveCustomers 
    ? (inactiveCustomers.length / totalCustomers) * 100 
    : 0;

  return {
    churnRate: churnRate.toFixed(2),
    inactiveCount: inactiveCustomers?.length || 0,
    atRiskCustomers: inactiveCustomers || [],
  };
}
