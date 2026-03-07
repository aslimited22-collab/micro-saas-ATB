import { majorArcana } from './major-arcana'
import type { TarotCard } from '@/types'

// Full deck: Major Arcana (22 cards) + Minor Arcana (56 cards)
// MVP starts with Major Arcana; Minor Arcana structure ready for expansion
export const tarotDeck: TarotCard[] = [...majorArcana]

export function getCardById(id: number): TarotCard | undefined {
  return tarotDeck.find((card) => card.id === id)
}

export function getCardByName(name: string): TarotCard | undefined {
  return tarotDeck.find((card) => card.name.toLowerCase() === name.toLowerCase())
}

export { majorArcana }
