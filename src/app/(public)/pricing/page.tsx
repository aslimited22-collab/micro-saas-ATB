import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PLANS } from '@/config/plans'

export const metadata: Metadata = { title: 'Pricing' }

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white">Choose Your Plan</h1>
        <p className="mt-4 text-lg text-white/60">
          Start free. Upgrade when you need more.
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {PLANS.map((plan) => (
          <Card
            key={plan.id}
            className={`relative p-8 ${plan.popular ? 'border-purple-500/50 shadow-purple-500/10 shadow-xl' : ''}`}
          >
            {plan.popular && (
              <Badge variant="premium" className="absolute -top-3 left-6">Most Popular</Badge>
            )}
            <h3 className="text-xl font-bold text-white">{plan.name}</h3>
            <p className="mt-1 text-sm text-white/60">{plan.description}</p>
            <div className="mt-6">
              <span className="text-4xl font-bold text-white">${plan.price.monthly}</span>
              {plan.price.monthly > 0 && <span className="text-white/50">/month</span>}
            </div>
            {plan.price.yearly > 0 && (
              <p className="mt-1 text-sm text-white/40">
                or ${plan.price.yearly}/year (save {Math.round((1 - plan.price.yearly / (plan.price.monthly * 12)) * 100)}%)
              </p>
            )}
            <ul className="mt-8 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature.text} className="flex items-center gap-3 text-sm">
                  {feature.included ? (
                    <svg className="h-4 w-4 text-purple-400 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4 text-white/20 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  <span className={feature.included ? 'text-white/80' : 'text-white/30'}>
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full" variant={plan.popular ? 'default' : 'outline'} size="lg" asChild>
              <Link href="/signup">{plan.id === 'free' ? 'Get Started Free' : 'Start Premium'}</Link>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
