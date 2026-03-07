import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getReadingById } from '@/features/tarot/actions'
import { ReadingResult } from '@/features/tarot/components'

export const metadata: Metadata = { title: 'Reading' }

export default async function ReadingDetailPage({ params }: { params: { id: string } }) {
  const { reading, error } = await getReadingById(params.id)

  if (error || !reading) {
    notFound()
  }

  return (
    <ReadingResult
      cards={reading.cards}
      interpretation={reading.interpretation}
      category={reading.category}
      question={reading.question}
      spreadId={reading.spread_id}
      createdAt={reading.created_at}
    />
  )
}
