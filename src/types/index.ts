export type { Database } from './database'

export type Plan = 'free' | 'premium'
export type UserRole = 'user' | 'admin'
export type ReadingCategory = 'love' | 'career' | 'spirituality' | 'financial' | 'daily'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing'

export interface UserProfile {
  id: string
  name: string | null
  email: string
  avatarUrl: string | null
  role: UserRole
  locale: string
}

export interface Subscription {
  id: string
  userId: string
  plan: Plan
  status: SubscriptionStatus
  currentPeriodEnd: string | null
}

export interface TarotReading {
  id: string
  userId: string
  category: ReadingCategory
  question: string | null
  cards: DrawnCard[]
  interpretation: string
  isPremium: boolean
  createdAt: string
}

export interface JournalEntry {
  id: string
  userId: string
  title: string
  content: string
  linkedReadingId: string | null
  createdAt: string
  updatedAt: string
}

export interface DrawnCard {
  id: number
  name: string
  arcana: 'major' | 'minor'
  isReversed: boolean
}

export interface TarotCard {
  id: number
  name: string
  arcana: 'major' | 'minor'
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles'
  number?: number
  keywords: string[]
  meanings: {
    general: { upright: string; reversed: string }
    love: { upright: string; reversed: string }
    career: { upright: string; reversed: string }
    spirituality: { upright: string; reversed: string }
    financial: { upright: string; reversed: string }
  }
  imageSlug: string
}

export interface ReadingRequest {
  category: ReadingCategory
  question?: string
  numberOfCards?: number
}

export interface ReadingResponse {
  reading: TarotReading
  isLimitReached?: boolean
}
