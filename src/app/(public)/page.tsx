import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PLANS, getYearlySavingsPercent } from '@/config/plans'
import { getTranslations } from '@/config/i18n'
import { TestimonialsSection } from '@/components/shared/testimonials-section'

const locale = 'pt-br'
const t = getTranslations(locale)

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Badge variant="premium" className="mb-6">
          {t.hero.badge}
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent">
            {t.hero.title1}
          </span>
          <br />
          <span className="text-white/90">{t.hero.title2}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">{t.hero.description}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/signup">{t.hero.cta}</Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/pricing">{t.hero.viewPlans}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.features.title}</h2>
          <p className="mt-4 text-lg text-white/60">{t.features.subtitle}</p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((feature) => (
            <Card key={feature.title} className="p-6 transition-colors hover:border-purple-500/30">
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm text-white/60">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  const categoryIds = ['love', 'career', 'spirituality', 'financial', 'daily'] as const
  const emojis: Record<string, string> = {
    love: '💜',
    career: '⭐',
    spirituality: '🔮',
    financial: '💰',
    daily: '☀️',
  }

  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.categories.title}</h2>
          <p className="mt-4 text-lg text-white/60">{t.categories.subtitle}</p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {categoryIds.map((catId) => {
            const cat = t.categories.items[catId]
            return (
              <Card
                key={catId}
                className="w-48 cursor-pointer p-6 text-center transition-all hover:scale-105 hover:border-purple-500/30"
              >
                <div className="text-4xl">{emojis[catId]}</div>
                <h3 className="mt-3 font-semibold text-white">{cat.label}</h3>
                <p className="mt-1 text-xs text-white/50">{cat.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  const premiumPlan = PLANS.find((p) => p.id === 'premium')!
  const freePlan = PLANS.find((p) => p.id === 'free')!
  const yearlySavings = getYearlySavingsPercent(premiumPlan)
  const yearlyMonthlyPrice = Math.round((premiumPlan.price.yearly / 12) * 100) / 100

  const displayPlans = [
    {
      key: 'free',
      name: t.pricing.plans.free.name,
      description: t.pricing.plans.free.description,
      priceLabel: 'R$0',
      period: '',
      features: freePlan.features,
      cta: t.pricing.startFree,
      popular: false,
      variant: 'outline' as const,
    },
    {
      key: 'monthly',
      name: t.pricing.plans.premiumMonthly.name,
      description: t.pricing.plans.premiumMonthly.description,
      priceLabel: `R$${premiumPlan.price.monthly.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      features: premiumPlan.features,
      cta: t.pricing.subscribeMontly,
      popular: false,
      variant: 'outline' as const,
    },
    {
      key: 'yearly',
      name: t.pricing.plans.premiumYearly.name,
      description: t.pricing.plans.premiumYearly.description,
      priceLabel: `R$${yearlyMonthlyPrice.toFixed(2).replace('.', ',')}`,
      period: t.pricing.perMonth,
      subtitle: `${t.pricing.billedYearly} — R$${premiumPlan.price.yearly.toFixed(2).replace('.', ',')}${t.pricing.perYear}`,
      features: premiumPlan.features,
      cta: t.pricing.subscribeYearly,
      popular: true,
      variant: 'default' as const,
      savingsBadge: `${t.pricing.save} ${yearlySavings}%`,
    },
  ]

  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.pricing.title}</h2>
          <p className="mt-4 text-lg text-white/60">{t.pricing.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {displayPlans.map((plan) => (
            <Card
              key={plan.key}
              className={`relative p-8 ${plan.popular ? 'border-purple-500/50 shadow-purple-500/10 shadow-xl' : ''}`}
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
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="h-4 w-4 shrink-0 text-white/20"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    )}
                    <span className={feature.included ? 'text-white/80' : 'text-white/30'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              <Button className="mt-8 w-full" variant={plan.variant} size="lg" asChild>
                <Link href="/signup">{plan.cta}</Link>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.cta.title}</h2>
        <p className="mt-4 text-lg text-white/60">{t.cta.subtitle}</p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="/signup">{t.cta.button}</Link>
        </Button>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      <TestimonialsSection locale={locale} />
      <PricingSection />
      <CTASection />
    </>
  )
}
