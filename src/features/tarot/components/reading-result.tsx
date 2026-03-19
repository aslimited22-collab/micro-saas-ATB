import { TarotCard } from './tarot-card'
import { PremiumReadingTeaser } from './premium-reading-teaser'
import { SPREADS } from '@/types/tarot'
import type { DrawnCard } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

interface ReadingResultProps {
  cards: DrawnCard[]
  interpretation: string
  category: string
  question?: string | null
  spreadId?: string
  createdAt: string
  isPremium?: boolean
  userPlan?: 'free' | 'premium'
}

export function ReadingResult({
  cards,
  interpretation,
  category,
  question,
  spreadId = 'three-card',
  createdAt,
  isPremium = false,
  userPlan = 'free',
}: ReadingResultProps) {
  const spread = SPREADS.find((s) => s.id === spreadId) || SPREADS[1]
  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Badge>{category}</Badge>
          <span className="text-sm text-white/40">{date}</span>
        </div>
        <h1 className="text-2xl font-bold text-white">{spread.name} Reading</h1>
        {question && <p className="mt-2 text-white/60 italic">&quot;{question}&quot;</p>}
      </div>

      {/* Cards */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Your Cards</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <TarotCard
              key={index}
              card={card}
              position={spread.positions[index]}
            />
          ))}
        </div>
      </div>

      {/* Interpretation */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Interpretation</h2>
        <div className="prose prose-invert max-w-none">
          <p className="text-white/80 leading-relaxed whitespace-pre-line">{interpretation}</p>
        </div>
      </Card>

      {/* Premium Teaser - shown to free users after non-premium readings */}
      {!isPremium && userPlan === 'free' && <PremiumReadingTeaser />}
    </div>
  )
}
