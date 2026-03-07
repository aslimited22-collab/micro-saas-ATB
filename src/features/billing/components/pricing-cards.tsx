'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PLANS } from '@/config/plans'
import { createCheckoutSession } from '../actions'

interface PricingCardsProps {
  currentPlan?: string
}

export function PricingCards({ currentPlan = 'free' }: PricingCardsProps) {
  const [loading, setLoading] = useState<string | null>(null)

  const handleSubscribe = async (priceId: string) => {
    setLoading(priceId)
    const { url, error } = await createCheckoutSession(priceId)
    
    if (url) {
      window.location.assign(url)
    } else {
      alert(error || 'Failed to start checkout')
      setLoading(null)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {PLANS.map((plan) => {
        const isPremium = plan.id === 'premium'
        const isCurrent = currentPlan === plan.id
        
        return (
          <Card key={plan.id} className={`p-6 ${isPremium ? 'border-purple-500' : ''}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-sm text-white/60">{plan.description}</p>
              </div>
              {isCurrent && <Badge>Current</Badge>}
              {plan.popular && !isCurrent && <Badge variant="premium">Popular</Badge>}
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-white">
                ${isPremium ? plan.price.monthly : plan.price.monthly}
              </span>
              {isPremium && <span className="text-white/60">/month</span>}
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.filter(f => f.included).map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <span className="text-purple-400">✓</span>
                  {feature.text}
                </li>
              ))}
            </ul>

            {plan.id === 'free' && isCurrent ? (
              <Button variant="outline" className="w-full" disabled>
                Current Plan
              </Button>
            ) : plan.id === 'premium' && isCurrent ? (
              <Button variant="outline" className="w-full" disabled>
                Active Subscription
              </Button>
            ) : isPremium ? (
              <>
                <Button
                  className="w-full mb-2"
                  onClick={() => handleSubscribe(plan.stripePriceId.monthly)}
                  disabled={loading === plan.stripePriceId.monthly}
                >
                  {loading === plan.stripePriceId.monthly ? 'Loading...' : 'Upgrade to Premium'}
                </Button>
                {plan.stripePriceId.yearly && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleSubscribe(plan.stripePriceId.yearly)}
                    disabled={loading === plan.stripePriceId.yearly}
                  >
                    {loading === plan.stripePriceId.yearly ? 'Loading...' : 'Upgrade (Yearly - Save 20%)'}
                  </Button>
                )}
              </>
            ) : null}
          </Card>
        )
      })}
    </div>
  )
}
