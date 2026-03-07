export interface PlanFeature {
  text: string
  included: boolean
}

export interface PricingPlan {
  id: 'free' | 'premium'
  name: string
  description: string
  price: { monthly: number; yearly: number }
  currency: string
  stripePriceId: {
    monthly: string
    yearly: string
  }
  features: PlanFeature[]
  limits: {
    dailyReadings: number
    historyDays: number
    spreads: string[]
  }
  popular?: boolean
}

export const PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Explorer',
    description: 'Start your spiritual journey',
    price: { monthly: 0, yearly: 0 },
    currency: 'USD',
    stripePriceId: { monthly: '', yearly: '' },
    features: [
      { text: '1 reading per day', included: true },
      { text: 'Single card spread', included: true },
      { text: '3-card spread', included: true },
      { text: '7 days of history', included: true },
      { text: 'Basic journal', included: true },
      { text: 'Celtic Cross spread', included: false },
      { text: 'Unlimited readings', included: false },
      { text: 'Full history', included: false },
      { text: 'Premium interpretations', included: false },
    ],
    limits: {
      dailyReadings: 1,
      historyDays: 7,
      spreads: ['single', 'three-card'],
    },
  },
  {
    id: 'premium',
    name: 'Mystic',
    description: 'Unlock your full spiritual potential',
    price: { monthly: 9.99, yearly: 79.99 },
    currency: 'USD',
    stripePriceId: {
      monthly: process.env.STRIPE_PREMIUM_MONTHLY_PRICE_ID || '',
      yearly: process.env.STRIPE_PREMIUM_YEARLY_PRICE_ID || '',
    },
    features: [
      { text: 'Unlimited readings', included: true },
      { text: 'All spreads including Celtic Cross', included: true },
      { text: 'Full reading history', included: true },
      { text: 'Advanced AI interpretations', included: true },
      { text: 'Unlimited journal entries', included: true },
      { text: 'Priority support', included: true },
      { text: 'Early access to new features', included: true },
      { text: 'Link readings to journal', included: true },
      { text: 'Export readings', included: true },
    ],
    limits: {
      dailyReadings: Infinity,
      historyDays: Infinity,
      spreads: ['single', 'three-card', 'celtic-cross'],
    },
    popular: true,
  },
]

export function getPlan(planId: 'free' | 'premium') {
  return PLANS.find((p) => p.id === planId)!
}
