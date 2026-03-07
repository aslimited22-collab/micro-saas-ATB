import type { Metadata } from 'next'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = { title: 'Reading Details' }

export default async function ReadingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/dashboard/readings" className="text-sm text-purple-400 hover:text-purple-300">
            &larr; Back to Readings
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-white">Reading Details</h1>
        </div>
        <Badge>Love</Badge>
      </div>

      {/* Cards Display */}
      <Card className="p-8">
        <h2 className="text-lg font-semibold text-white mb-4">Cards Drawn</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="w-32 h-48 rounded-lg bg-gradient-to-br from-purple-500/20 to-amber-500/20 border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <p className="text-xs text-white/50">Position 1</p>
              <p className="mt-1 text-sm font-medium text-white">The Fool</p>
              <p className="text-xs text-purple-400">Upright</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Interpretation */}
      <Card className="p-8">
        <h2 className="text-lg font-semibold text-white mb-4">Interpretation</h2>
        <p className="text-white/70 leading-relaxed">
          Reading interpretation will appear here when connected to the AI engine.
          This is a placeholder for reading ID: {id}
        </p>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/journal">Save to Journal</Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/readings/new">New Reading</Link>
        </Button>
      </div>
    </div>
  )
}
