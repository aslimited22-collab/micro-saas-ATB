import { getCardById } from '../data'
import type { DrawnCard } from '@/types'
import { Card } from '@/components/ui/card'

interface TarotCardProps {
  card: DrawnCard
  position?: {
    label: string
    description: string
  }
}

export function TarotCard({ card, position }: TarotCardProps) {
  const fullCard = getCardById(card.id)
  
  if (!fullCard) return null

  return (
    <Card className="p-6 text-center">
      {position && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-purple-400 uppercase tracking-wide">{position.label}</p>
          <p className="text-xs text-white/40 mt-0.5">{position.description}</p>
        </div>
      )}
      
      {/* Card visual representation */}
      <div className={`mx-auto w-32 h-48 rounded-lg bg-gradient-to-br from-purple-600/20 to-amber-600/20 border border-white/10 flex items-center justify-center mb-4 ${card.isReversed ? 'rotate-180' : ''}`}>
        <div className="text-4xl">🃏</div>
      </div>

      {/* Card info */}
      <h3 className="font-semibold text-white text-lg">{fullCard.name}</h3>
      <p className="text-xs text-purple-400 mt-1">{card.isReversed ? 'Reversed' : 'Upright'}</p>
      <div className="mt-3 flex flex-wrap gap-1.5 justify-center">
        {fullCard.keywords.slice(0, 3).map((keyword) => (
          <span key={keyword} className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/60">
            {keyword}
          </span>
        ))}
      </div>
    </Card>
  )
}
