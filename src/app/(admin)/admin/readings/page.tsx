import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAdminReadings, getAdminStats } from '@/features/admin/actions'

export const metadata: Metadata = { title: 'Readings - Admin' }

export default async function AdminReadingsPage() {
  const [readings, stats] = await Promise.all([getAdminReadings(), getAdminStats()])

  const premiumReadings = readings.filter((r) => r.is_premium).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Readings</h1>
        <p className="mt-1 text-white/60">View all tarot readings on the platform</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-6">
          <p className="text-sm text-white/50">Total Readings</p>
          <p className="mt-2 text-3xl font-bold text-white">{stats.totalReadings}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Today</p>
          <p className="mt-2 text-3xl font-bold text-white">{stats.readingsToday}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Premium Readings</p>
          <p className="mt-2 text-3xl font-bold text-white">{premiumReadings}</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Readings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-left font-medium text-white/60">User</th>
                  <th className="pb-3 text-left font-medium text-white/60">Category</th>
                  <th className="pb-3 text-left font-medium text-white/60">Question</th>
                  <th className="pb-3 text-left font-medium text-white/60">Date</th>
                </tr>
              </thead>
              <tbody>
                {readings.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-white/40">
                      No readings yet.
                    </td>
                  </tr>
                ) : (
                  readings.map((reading) => (
                    <tr key={reading.id} className="border-b border-white/5">
                      <td className="py-3 text-white">
                        {reading.user?.name || reading.user?.email || 'Unknown'}
                      </td>
                      <td className="py-3">
                        <Badge>{reading.category}</Badge>
                      </td>
                      <td className="py-3 text-white/60 max-w-xs truncate">
                        {reading.question || 'General reading'}
                      </td>
                      <td className="py-3 text-white/50">
                        {new Date(reading.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
