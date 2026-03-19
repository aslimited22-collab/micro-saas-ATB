import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PLANS, getYearlySavingsPercent } from '@/config/plans'
import { getTranslations } from '@/config/i18n'
import { ComparisonTable } from '@/features/billing/components/comparison-table'
import { PricingFaq } from '@/features/billing/components/pricing-faq'
import { TestimonialsSection } from '@/components/shared/testimonials-section'

export const metadata: Metadata = { title: 'Pricing' }

function TrustBadges({ locale = 'pt-br' }: { locale?: 'pt-br' | 'en' }) {
  const t = getTranslations(locale)
  const badges = [
    {
      label: t.trust.cancelAnytime,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: t.trust.securePayment,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
    },
    {
      label: t.trust.moneyBack,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {badges.map((badge) => (
        <div key={badge.label} className="flex items-center gap-2 text-sm text-white/50">
          <span className="text-purple-400">{badge.icon}</span>
          {badge.label}
        </div>
      ))}
    </div>
  )
}

export default function PricingPage() {
  const locale = 'pt-br'
  const t = getTranslations(locale)
  const premiumPlan = PLANS.find((p) => p.id === 'premium')!
  const freePlan = PLANS.find((p) => p.id === 'free')!
  const yearlySavings = getYearlySavingsPercent(premiumPlan)
  const yearlyMonthlyPrice = Math.round((premiumPlan.price.yearly / 12) * 100) / 100

  const displayPlans = [
    {
      key: 'free',
      name: t.pricing.plans.free.name,
      description: t.pricing.plans.free.description,
      price: 0,
      priceLabel: 'R$0',
      period: '',
      features: freePlan.features,
      cta: t.pricing.startFree,
      href: '/signup',
      popular: false,
      variant: 'outline' as const,
    },
    {
      key: 'monthly',
      name: t.pricing.plans.premiumMonthly.name,
      description: t.pricing.plans.premiumMonthly.description,
      price: premiumPlan.price.monthly,
      priceLabel: `R$${premiumPlan.price.monthly.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      features: premiumPlan.features,
      cta: t.pricing.subscribeMontly,
      href: '/signup',
      popular: false,
      variant: 'outline' as const,
    },
    {
      key: 'yearly',
      name: t.pricing.plans.premiumYearly.name,
      description: t.pricing.plans.premiumYearly.description,
      price: yearlyMonthlyPrice,
      priceLabel: `R$${yearlyMonthlyPrice.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      subtitle: `${t.pricing.billedYearly} — R$${premiumPlan.price.yearly.toFixed(2).replace('.', ',')}${t.pricing.perYear}`,
      features: premiumPlan.features,
      cta: t.pricing.subscribeYearly,
      href: '/signup',
      popular: true,
      variant: 'default' as const,
      savingsBadge: `${t.pricing.save} ${yearlySavings}%`,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-24">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white">{t.pricing.title}</h1>
        <p className="mt-4 text-lg text-white/60">{t.pricing.subtitle}</p>
      </div>

      {/* Pricing Cards - 3 columns */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {displayPlans.map((plan) => (
          <Card
            key={plan.key}
            className={`relative p-8 ${plan.popular ? 'border-purple-500/50 shadow-purple-500/10 shadow-xl scale-105' : ''}`}
          >
            {plan.popular && (
              <Badge variant="premium" className="absolute -top-3 left-6">
                {t.pricing.mostPopular}
              </Badge>
            )}
            {'savingsBadge' in plan && plan.savingsBadge && (
              <Badge className="absolute -top-3 right-6 bg-green-600/90 text-white">
                {plan.savingsBadge}
              </Badge>
            )}
            <h3 className="text-xl font-bold text-white">{plan.name}</h3>
            <p className="mt-1 text-sm text-white/60">{plan.description}</p>
            <div className="mt-6">
              <span className="text-4xl font-bold text-white">{plan.priceLabel}</span>
              {plan.period && <span className="text-white/50">{plan.period}</span>}
            </div>
            {'subtitle' in plan && plan.subtitle && (
              <p className="mt-1 text-xs text-white/40">{plan.subtitle}</p>
            )}
            <ul className="mt-8 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature.text} className="flex items-center gap-3 text-sm">
                  {feature.included ? (
                    <svg
                      className="h-4 w-4 shrink-0 text-purple-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <svg
                      className="h-4 w-4 shrink-0 text-white/20"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  <span className={feature.included ? 'text-white/80' : 'text-white/30'}>
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full" variant={plan.variant} size="lg" asChild>
              <Link href={plan.href}>{plan.cta}</Link>
            </Button>
          </Card>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="mt-16">
        <TrustBadges locale={locale} />
      </div>

      {/* Testimonials */}
      <TestimonialsSection locale={locale} />

      {/* Comparison Table */}
      <div className="mt-16">
        <ComparisonTable locale={locale} />
      </div>

      {/* FAQ */}
      <div className="mt-24">
        <PricingFaq locale={locale} />
      </div>
    </div>
  )
}
