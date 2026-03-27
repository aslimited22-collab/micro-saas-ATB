'use server'

import { createClient } from '@/lib/supabase/server'

export async function getAdminStats() {
  const supabase = await createClient()

  const [usersResult, premiumResult, readingsResult, todayReadingsResult] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('plan', 'premium').eq('status', 'active'),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }).gte('created_at', new Date().toISOString().split('T')[0] + 'T00:00:00'),
  ])

  return {
    totalUsers: usersResult.count ?? 0,
    premiumUsers: premiumResult.count ?? 0,
    totalReadings: readingsResult.count ?? 0,
    readingsToday: todayReadingsResult.count ?? 0,
  }
}

export async function getAdminUsers() {
  const supabase = await createClient()

  const { data: profiles } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  if (!profiles) return []

  const userIds = profiles.map((p) => p.id)
  const { data: subscriptions } = await supabase
    .from('subscriptions')
    .select('*')
    .in('user_id', userIds)

  const subsMap = new Map(subscriptions?.map((s) => [s.user_id, s]) ?? [])

  return profiles.map((p) => ({
    ...p,
    subscription: subsMap.get(p.id) ?? null,
  }))
}

export async function getAdminReadings() {
  const supabase = await createClient()

  const { data: readings } = await supabase
    .from('tarot_readings')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  if (!readings) return []

  const userIds = [...new Set(readings.map((r) => r.user_id))]
  const { data: profiles } = await supabase
    .from('profiles')
    .select('id, name, email')
    .in('id', userIds)

  const profileMap = new Map(profiles?.map((p) => [p.id, p]) ?? [])

  return readings.map((r) => ({
    ...r,
    user: profileMap.get(r.user_id) ?? null,
  }))
}

export async function getAdminMetrics() {
  const supabase = await createClient()

  const now = new Date()
  const todayStart = now.toISOString().split('T')[0] + 'T00:00:00'
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()

  const [
    totalUsers,
    premiumUsers,
    dailyReadings,
    weeklyReadings,
    monthlyReadings,
    totalReadings,
    weeklyNewUsers,
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('plan', 'premium').eq('status', 'active'),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }).gte('created_at', todayStart),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }).gte('created_at', weekAgo),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }).gte('created_at', monthAgo),
    supabase.from('tarot_readings').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).gte('created_at', weekAgo),
  ])

  const total = totalUsers.count ?? 0
  const premium = premiumUsers.count ?? 0
  const conversionRate = total > 0 ? ((premium / total) * 100).toFixed(1) : '0'

  return {
    totalUsers: total,
    premiumUsers: premium,
    conversionRate,
    dailyReadings: dailyReadings.count ?? 0,
    weeklyReadings: weeklyReadings.count ?? 0,
    monthlyReadings: monthlyReadings.count ?? 0,
    totalReadings: totalReadings.count ?? 0,
    weeklyNewUsers: weeklyNewUsers.count ?? 0,
  }
}
