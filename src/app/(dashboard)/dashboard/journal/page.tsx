import type { Metadata } from 'next'
import Link from 'next/link'
import { getJournalEntries } from '@/features/journal/actions'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/shared/empty-state'
import { JournalEditor } from '@/features/journal/components'

export const metadata: Metadata = { title: 'Journal' }

export default async function JournalPage() {
  const { entries } = await getJournalEntries()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Spiritual Journal</h1>
        <p className="mt-1 text-white/60">Record your thoughts and reflections</p>
      </div>

      {/* New Entry Form */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-white mb-4">New Entry</h2>
        <JournalEditor />
      </Card>

      {/* Journal Entries */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Entries</h2>
        {entries.length === 0 ? (
          <EmptyState
            title="No journal entries yet"
            description="Start writing to track your spiritual journey"
          />
        ) : (
          <div className="grid gap-4">
            {entries.map((entry) => (
              <Link key={entry.id} href={`/dashboard/journal/${entry.id}`}>
                <Card className="p-6 hover:border-purple-500/30 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">{entry.title}</h3>
                    <span className="text-sm text-white/40">
                      {new Date(entry.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-white/70 whitespace-pre-line line-clamp-3">
                    {entry.content}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
