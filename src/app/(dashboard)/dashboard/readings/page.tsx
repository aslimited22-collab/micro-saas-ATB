import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Readings' }

export default function ReadingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Your Readings</h1>
          <p className="mt-1 text-white/60">All your tarot readings in one place</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/readings/new">New Reading</Link>
        </Button>
      </div>

      <Card className="p-12 text-center">
        <div className="text-4xl mb-4">🃏</div>
        <h3 className="text-lg font-medium text-white/80">No readings yet</h3>
        <p className="mt-1 text-sm text-white/50">Your reading history will appear here</p>
        <Button size="sm" className="mt-4" asChild>
          <Link href="/dashboard/readings/new">Start Your First Reading</Link>
        </Button>
      </Card>
    </div>
  )
}
