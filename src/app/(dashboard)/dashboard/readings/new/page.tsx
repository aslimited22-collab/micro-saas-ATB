import type { Metadata } from 'next'
import { ReadingForm } from '@/features/tarot/components'

export const metadata: Metadata = { title: 'New Reading' }

export default function NewReadingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">New Reading</h1>
        <p className="mt-1 text-white/60">Choose your category and spread to begin</p>
      </div>

      <ReadingForm />
    </div>
  )
}
