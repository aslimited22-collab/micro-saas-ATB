import { tarotDeck } from '../data'
import type { DrawnCard, TarotCard } from '@/types'

/**
 * Fisher-Yates shuffle algorithm for fair card randomization
 */
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Draw random cards from the tarot deck
 * Each card has a 30% chance of being reversed
 */
export function drawCards(count: number): DrawnCard[] {
  if (count > tarotDeck.length) {
    throw new Error(`Cannot draw ${count} cards from a deck of ${tarotDeck.length}`)
  }

  const shuffled = shuffle(tarotDeck)
  const selected = shuffled.slice(0, count)

  return selected.map((card: TarotCard) => ({
    id: card.id,
    name: card.name,
    arcana: card.arcana,
    isReversed: Math.random() < 0.3,
  }))
}

/**
 * Get the number of cards for a spread type
 */
export function getSpreadCardCount(spreadId: string): number {
  const spreadSizes: Record<string, number> = {
    single: 1,
    'three-card': 3,
    'celtic-cross': 10,
  }
  return spreadSizes[spreadId] || 3
}
