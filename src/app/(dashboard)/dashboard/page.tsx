import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = { title: 'Dashboard' }

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="mt-1 text-white/60">Here is an overview of your spiritual journey</p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <div className="text-2xl">✨</div>
          <h3 className="mt-3 font-semibold text-white">New Reading</h3>
          <p className="mt-1 text-sm text-white/50">Get a personalized tarot reading</p>
          <Button size="sm" className="mt-4" asChild>
            <Link href="/dashboard/readings/new">Start Reading</Link>
          </Button>
        </Card>
        <Card className="p-6">
          <div className="text-2xl">📖</div>
          <h3 className="mt-3 font-semibold text-white">Journal</h3>
          <p className="mt-1 text-sm text-white/50">Record your reflections</p>
          <Button variant="outline" size="sm" className="mt-4" asChild>
            <Link href="/dashboard/journal">Open Journal</Link>
          </Button>
        </Card>
        <Card className="p-6">
          <div className="text-2xl">📊</div>
          <h3 className="mt-3 font-semibold text-white">Your Stats</h3>
          <p className="mt-1 text-sm text-white/50">Track your journey</p>
          <div className="mt-4 flex gap-4">
            <div>
              <p className="text-2xl font-bold text-purple-400">0</p>
              <p className="text-xs text-white/40">Readings</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400">0</p>
              <p className="text-xs text-white/40">Journal</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Plan Status */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white">Current Plan</h3>
              <Badge>Explorer (Free)</Badge>
            </div>
            <p className="mt-1 text-sm text-white/50">1 reading per day, basic spreads</p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/billing">Upgrade</Link>
          </Button>
        </div>
      </Card>

      {/* Recent Readings */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent Readings</h2>
          <Link href="/dashboard/readings" className="text-sm text-purple-400 hover:text-purple-300">
            View all
          </Link>
        </div>
        <Card className="mt-4 p-12 text-center">
          <p className="text-white/40">No readings yet. Start your first reading!</p>
          <Button size="sm" className="mt-4" asChild>
            <Link href="/dashboard/readings/new">Get Your First Reading</Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}
