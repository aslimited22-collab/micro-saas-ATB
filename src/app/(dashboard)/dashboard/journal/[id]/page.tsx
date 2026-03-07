import type { Metadata } from 'next'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Journal Entry' }

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/journal" className="text-sm text-purple-400 hover:text-purple-300">
          &larr; Back to Journal
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-white">Journal Entry</h1>
        <p className="mt-1 text-sm text-white/50">Entry ID: {id}</p>
      </div>

      <Card className="p-8">
        <h2 className="text-xl font-semibold text-white">Entry Title</h2>
        <p className="mt-1 text-sm text-white/40">Created on January 1, 2025</p>
        <div className="mt-6 text-white/70 leading-relaxed">
          <p>Journal entry content will appear here when connected to the database.</p>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button variant="outline" size="sm">Edit</Button>
        <Button variant="destructive" size="sm">Delete</Button>
      </div>
    </div>
  )
}
