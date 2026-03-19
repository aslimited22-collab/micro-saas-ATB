'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PLANS, getYearlySavingsPercent } from '@/config/plans'
import { getTranslations, type Locale } from '@/config/i18n'
import { createCheckoutSession } from '../actions'

interface PricingCardsProps {
  currentPlan?: string
  locale?: Locale
}

export function PricingCards({ currentPlan = 'free', locale = 'pt-br' }: PricingCardsProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const t = getTranslations(locale)
  const premiumPlan = PLANS.find((p) => p.id === 'premium')!
  const freePlan = PLANS.find((p) => p.id === 'free')!
  const yearlySavings = getYearlySavingsPercent(premiumPlan)
  const yearlyMonthlyPrice = Math.round((premiumPlan.price.yearly / 12) * 100) / 100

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

  const isPremiumActive = currentPlan === 'premium'

  const displayPlans = [
    {
      key: 'free',
      name: t.pricing.plans.free.name,
      description: t.pricing.plans.free.description,
      priceLabel: 'R$0',
      period: '',
      features: freePlan.features.filter((f) => f.included),
      isCurrent: currentPlan === 'free',
      popular: false,
      priceId: null as string | null,
    },
    {
      key: 'monthly',
      name: t.pricing.plans.premiumMonthly.name,
      description: t.pricing.plans.premiumMonthly.description,
      priceLabel: `R$${premiumPlan.price.monthly.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      features: premiumPlan.features.filter((f) => f.included),
      isCurrent: isPremiumActive,
      popular: false,
      priceId: premiumPlan.stripePriceId.monthly,
    },
    {
      key: 'yearly',
      name: t.pricing.plans.premiumYearly.name,
      description: t.pricing.plans.premiumYearly.description,
      priceLabel: `R$${yearlyMonthlyPrice.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      subtitle: `${t.pricing.billedYearly} — R$${premiumPlan.price.yearly.toFixed(2).replace('.', ',')}${t.pricing.perYear}`,
      features: premiumPlan.features.filter((f) => f.included),
      isCurrent: isPremiumActive,
      popular: true,
      priceId: premiumPlan.stripePriceId.yearly,
      savingsBadge: `${t.pricing.save} ${yearlySavings}%`,
    },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {displayPlans.map((plan) => (
        <Card
          key={plan.key}
          className={`p-6 ${plan.popular ? 'border-purple-500' : ''}`}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="text-sm text-white/60">{plan.description}</p>
            </div>
            {plan.isCurrent && <Badge>{t.pricing.current}</Badge>}
            {plan.popular && !plan.isCurrent && <Badge variant="premium">{t.pricing.mostPopular}</Badge>}
          </div>

          <div className="mb-1">
            <span className="text-4xl font-bold text-white">{plan.priceLabel}</span>
            {plan.period && <span className="text-white/60">{plan.period}</span>}
          </div>
          {'subtitle' in plan && plan.subtitle && (
            <p className="mb-4 text-xs text-white/40">{plan.subtitle}</p>
          )}
          {'savingsBadge' in plan && plan.savingsBadge && (
            <Badge className="mb-4 bg-green-600/90 text-white">{plan.savingsBadge}</Badge>
          )}

          <ul className="mb-6 space-y-3">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-white/80">
                <span className="text-purple-400">&#10003;</span>
                {feature.text}
              </li>
            ))}
          </ul>

          {plan.isCurrent ? (
            <Button variant="outline" className="w-full" disabled>
              {plan.key === 'free' ? t.pricing.current : t.pricing.activeSubscription}
            </Button>
          ) : plan.priceId ? (
            <Button
              className="w-full"
              variant={plan.popular ? 'default' : 'outline'}
              onClick={() => handleSubscribe(plan.priceId!)}
              disabled={loading === plan.priceId}
            >
              {loading === plan.priceId ? 'Loading...' : t.pricing.upgradeNow}
            </Button>
          ) : null}
        </Card>
      ))}
    </div>
  )
}
