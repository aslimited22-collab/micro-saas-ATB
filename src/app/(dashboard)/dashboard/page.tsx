import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let readingsCount = 0
  let journalCount = 0
  let planName = 'Explorer (Free)'
  let planDescription = '1 reading per day, basic spreads'
  let recentReadings: Array<{ id: string; category: string; question: string | null; created_at: string }> = []

  if (user) {
    const [readingsResult, journalResult, subResult, recentResult] = await Promise.all([
      supabase
        .from('tarot_readings')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id),
      supabase
        .from('journal_entries')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id),
      supabase
        .from('subscriptions')
        .select('plan, status')
        .eq('user_id', user.id)
        .single(),
      supabase
        .from('tarot_readings')
        .select('id, category, question, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(3),
    ])

    readingsCount = readingsResult.count ?? 0
    journalCount = journalResult.count ?? 0
    recentReadings = recentResult.data ?? []

    if (subResult.data?.plan === 'premium') {
      planName = 'Mystic (Premium)'
      planDescription = 'Unlimited readings, all spreads, full history'
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="mt-1 text-white/60">Here is an overview of your spiritual journey</p>
      </div>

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
              <p className="text-2xl font-bold text-purple-400">{readingsCount}</p>
              <p className="text-xs text-white/40">Readings</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400">{journalCount}</p>
              <p className="text-xs text-white/40">Journal</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white">Current Plan</h3>
              <Badge>{planName}</Badge>
            </div>
            <p className="mt-1 text-sm text-white/50">{planDescription}</p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/billing">Upgrade</Link>
          </Button>
        </div>
      </Card>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent Readings</h2>
          <Link href="/dashboard/readings" className="text-sm text-purple-400 hover:text-purple-300">
            View all
          </Link>
        </div>
        {recentReadings.length === 0 ? (
          <Card className="mt-4 p-12 text-center">
            <p className="text-white/40">No readings yet. Start your first reading!</p>
            <Button size="sm" className="mt-4" asChild>
              <Link href="/dashboard/readings/new">Get Your First Reading</Link>
            </Button>
          </Card>
        ) : (
          <div className="mt-4 grid gap-3">
            {recentReadings.map((reading) => (
              <Link key={reading.id} href={`/dashboard/readings/${reading.id}`}>
                <Card className="p-4 hover:border-purple-500/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge>{reading.category}</Badge>
                      {reading.question && (
                        <span className="text-sm text-white/60 truncate max-w-xs">
                          {reading.question}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-white/40">
                      {new Date(reading.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
