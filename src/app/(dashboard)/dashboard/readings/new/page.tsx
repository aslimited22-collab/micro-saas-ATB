import type { Metadata } from 'next'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { READING_CATEGORIES } from '@/config/constants'
import { SPREADS } from '@/types/tarot'

export const metadata: Metadata = { title: 'New Reading' }

export default function NewReadingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">New Reading</h1>
        <p className="mt-1 text-white/60">Choose your category and spread to begin</p>
      </div>

      {/* Category Selection */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Choose a Category</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {READING_CATEGORIES.map((cat) => (
            <Card key={cat.id} className="cursor-pointer p-5 transition-all hover:border-purple-500/30 hover:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <h3 className="font-medium text-white">{cat.label}</h3>
                  <p className="text-xs text-white/50">{cat.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Spread Selection */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Choose a Spread</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {SPREADS.map((spread) => (
            <Card key={spread.id} className="cursor-pointer p-5 transition-all hover:border-purple-500/30 hover:bg-white/5">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-white">{spread.name}</h3>
                {spread.isPremium && <Badge variant="premium">Premium</Badge>}
              </div>
              <p className="mt-1 text-xs text-white/50">{spread.description}</p>
              <p className="mt-2 text-xs text-purple-400">{spread.positions.length} cards</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Question */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Your Question (Optional)</h2>
        <textarea
          className="flex min-h-[100px] w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
          placeholder="What would you like guidance on? (Optional - leave blank for a general reading)"
          maxLength={500}
        />
      </div>

      {/* Submit */}
      <div className="flex gap-3">
        <Button size="lg">Draw Cards</Button>
        <Button variant="ghost" size="lg" asChild>
          <Link href="/dashboard/readings">Cancel</Link>
        </Button>
      </div>
    </div>
  )
}
