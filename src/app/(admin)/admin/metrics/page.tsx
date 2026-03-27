import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminMetrics } from '@/features/admin/actions'

export const metadata: Metadata = { title: 'Metrics - Admin' }

export default async function AdminMetricsPage() {
  const metrics = await getAdminMetrics()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Metrics</h1>
        <p className="mt-1 text-white/60">Platform analytics and insights</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <p className="text-sm text-white/50">Total Users</p>
          <p className="mt-2 text-3xl font-bold text-white">{metrics.totalUsers}</p>
          <p className="mt-1 text-xs text-emerald-400">+{metrics.weeklyNewUsers} this week</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Premium Users</p>
          <p className="mt-2 text-3xl font-bold text-white">{metrics.premiumUsers}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Conversion Rate</p>
          <p className="mt-2 text-3xl font-bold text-white">{metrics.conversionRate}%</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">MRR</p>
          <p className="mt-2 text-3xl font-bold text-white">R${(metrics.premiumUsers * 29.9).toFixed(2)}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Readings Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-white/60">Today</span>
              <span className="text-sm font-medium text-white">{metrics.dailyReadings}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${Math.min((metrics.dailyReadings / Math.max(metrics.weeklyReadings, 1)) * 100, 100)}%` }} />
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">This Week</span>
              <span className="text-sm font-medium text-white">{metrics.weeklyReadings}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${Math.min((metrics.weeklyReadings / Math.max(metrics.monthlyReadings, 1)) * 100, 100)}%` }} />
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">This Month</span>
              <span className="text-sm font-medium text-white">{metrics.monthlyReadings}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${Math.min((metrics.monthlyReadings / Math.max(metrics.totalReadings, 1)) * 100, 100)}%` }} />
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">All Time</span>
              <span className="text-sm font-medium text-white">{metrics.totalReadings}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-white/60">Total Users</span>
              <span className="text-sm font-medium text-white">{metrics.totalUsers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">Premium Users</span>
              <span className="text-sm font-medium text-white">{metrics.premiumUsers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">Free Users</span>
              <span className="text-sm font-medium text-white">{metrics.totalUsers - metrics.premiumUsers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-white/60">New This Week</span>
              <span className="text-sm font-medium text-emerald-400">+{metrics.weeklyNewUsers}</span>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex justify-between">
                <span className="text-sm text-white/60">Avg Readings/User</span>
                <span className="text-sm font-medium text-white">
                  {metrics.totalUsers > 0 ? (metrics.totalReadings / metrics.totalUsers).toFixed(1) : '0'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
