import type { Metadata } from 'next'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Journal' }

export default function JournalPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Spiritual Journal</h1>
          <p className="mt-1 text-white/60">Record your reflections and insights</p>
        </div>
        <Button>New Entry</Button>
      </div>

      <Card className="p-12 text-center">
        <div className="text-4xl mb-4">📖</div>
        <h3 className="text-lg font-medium text-white/80">No journal entries yet</h3>
        <p className="mt-1 text-sm text-white/50">Start writing your spiritual reflections</p>
        <Button size="sm" className="mt-4">Create First Entry</Button>
      </Card>
    </div>
  )
}
