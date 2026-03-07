import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Metrics - Admin' }

export default function AdminMetricsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Metrics</h1>
        <p className="mt-1 text-white/60">Platform analytics and insights</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <p className="text-sm text-white/50">DAU</p>
          <p className="mt-2 text-3xl font-bold text-white">0</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">WAU</p>
          <p className="mt-2 text-3xl font-bold text-white">0</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Conversion Rate</p>
          <p className="mt-2 text-3xl font-bold text-white">0%</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-white/50">Churn Rate</p>
          <p className="mt-2 text-3xl font-bold text-white">0%</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Growth Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center text-white/30">
            Chart placeholder — integrate with a charting library
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
