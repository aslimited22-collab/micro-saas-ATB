import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminStats } from '@/features/admin/actions'

export const metadata: Metadata = { title: 'Admin Dashboard' }

export default async function AdminDashboardPage() {
  const { totalUsers, premiumUsers, totalReadings, readingsToday } = await getAdminStats()

  const conversionRate = totalUsers > 0 ? ((premiumUsers / totalUsers) * 100).toFixed(1) : '0'
  const mrr = premiumUsers * 29.9

  const stats = [
    { label: 'Total Users', value: String(totalUsers) },
    { label: 'Premium Users', value: String(premiumUsers) },
    { label: 'Readings Today', value: String(readingsToday) },
    { label: 'Revenue (MRR)', value: `R$${mrr.toFixed(2)}` },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="mt-1 text-white/60">Overview of your platform</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <p className="text-sm text-white/50">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Conversion Rate</span>
              <span className="text-white font-medium">{conversionRate}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Total Readings</span>
              <span className="text-white font-medium">{totalReadings}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Avg Readings/User</span>
              <span className="text-white font-medium">
                {totalUsers > 0 ? (totalReadings / totalUsers).toFixed(1) : '0'}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <a href="/admin/users" className="block text-purple-400 hover:text-purple-300">Manage Users</a>
            <a href="/admin/readings" className="block text-purple-400 hover:text-purple-300">View Readings</a>
            <a href="/admin/metrics" className="block text-purple-400 hover:text-purple-300">Platform Metrics</a>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
