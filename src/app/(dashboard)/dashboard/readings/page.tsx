import type { Metadata } from 'next'
import Link from 'next/link'
import { getUserReadings } from '@/features/tarot/actions'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/empty-state'

export const metadata: Metadata = { title: 'Readings' }

export default async function ReadingsPage() {
  const { readings } = await getUserReadings()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Your Readings</h1>
          <p className="mt-1 text-white/60">View your tarot reading history</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/readings/new">New Reading</Link>
        </Button>
      </div>

      {readings.length === 0 ? (
        <EmptyState
          title="No readings yet"
          description="Start your first tarot reading to receive spiritual guidance"
          action={
            <Button asChild>
              <Link href="/dashboard/readings/new">Get Your First Reading</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {readings.map((reading) => (
            <Link key={reading.id} href={`/dashboard/readings/${reading.id}`}>
              <Card className="p-6 hover:border-purple-500/30 transition-colors cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge>{reading.category}</Badge>
                      <span className="text-sm text-white/40">
                        {new Date(reading.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {reading.question ? (
                      <p className="text-white/80 italic">&quot;{reading.question}&quot;</p>
                    ) : (
                      <p className="text-white/60">General reading</p>
                    )}
                    <p className="mt-2 text-sm text-purple-400">
                      {reading.cards?.length || 3} cards drawn
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
