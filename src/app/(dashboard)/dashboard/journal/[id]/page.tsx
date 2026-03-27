import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { getJournalEntryById } from '@/features/journal/actions'
import { JournalEntryActions } from '@/features/journal/components'

export const metadata: Metadata = { title: 'Journal Entry' }

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { entry, error } = await getJournalEntryById(id)

  if (error || !entry) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/journal" className="text-sm text-purple-400 hover:text-purple-300">
          &larr; Back to Journal
        </Link>
      </div>

      <Card className="p-8">
        <h1 className="text-xl font-semibold text-white">{entry.title}</h1>
        <p className="mt-1 text-sm text-white/40">
          {new Date(entry.created_at).toLocaleDateString('pt-BR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          {entry.updated_at !== entry.created_at && ' (edited)'}
        </p>
        <div className="mt-6 text-white/70 leading-relaxed whitespace-pre-line">
          {entry.content}
        </div>
      </Card>

      <JournalEntryActions
        id={entry.id}
        initialTitle={entry.title}
        initialContent={entry.content}
      />
    </div>
  )
}
