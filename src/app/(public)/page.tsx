import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/config/site'
import { READING_CATEGORIES } from '@/config/constants'
import { PLANS } from '@/config/plans'

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Badge variant="premium" className="mb-6">AI-Powered Spiritual Guidance</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent">
            Discover Your Path
          </span>
          <br />
          <span className="text-white/90">With AI Tarot</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Reading</Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/pricing">View Plans</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      title: 'AI-Powered Readings',
      description: 'Get personalized tarot interpretations powered by advanced AI that understands your unique situation.',
      icon: '✨',
    },
    {
      title: 'Multiple Spreads',
      description: 'Choose from single card, three-card, or celtic cross spreads for the depth of insight you need.',
      icon: '🃏',
    },
    {
      title: 'Spiritual Journal',
      description: 'Record your reflections, track your growth, and connect insights to your readings.',
      icon: '📖',
    },
    {
      title: 'Personal Dashboard',
      description: 'Track your spiritual journey with reading history, patterns, and personalized insights.',
      icon: '📊',
    },
    {
      title: 'Daily Guidance',
      description: 'Start each day with a personalized card pull and AI-generated guidance for your day.',
      icon: '☀️',
    },
    {
      title: 'Private & Secure',
      description: 'Your readings and journal are private. We use encryption to protect your spiritual journey.',
      icon: '🔒',
    },
  ]

  return (
    <section id="features" className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Everything for Your Spiritual Journey
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Modern tools for ancient wisdom
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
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
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Choose Your Reading
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Select a category that speaks to your current needs
          </p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {READING_CATEGORIES.map((cat) => (
            <Card key={cat.id} className="w-48 p-6 text-center transition-all hover:border-purple-500/30 hover:scale-105 cursor-pointer">
              <div className="text-4xl">{cat.emoji}</div>
              <h3 className="mt-3 font-semibold text-white">{cat.label}</h3>
              <p className="mt-1 text-xs text-white/50">{cat.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Start free, upgrade when you&apos;re ready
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
                <span className="text-4xl font-bold text-white">
                  ${plan.price.monthly}
                </span>
                {plan.price.monthly > 0 && <span className="text-white/50">/month</span>}
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3 text-sm">
                    {feature.included ? (
                      <svg className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4 text-white/20" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    <span className={feature.included ? 'text-white/80' : 'text-white/30'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={plan.popular ? 'default' : 'outline'}
                size="lg"
                asChild
              >
                <Link href="/signup">
                  {plan.id === 'free' ? 'Get Started Free' : 'Start Premium'}
                </Link>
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
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Begin Your Journey Today
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Join thousands discovering their path with AI-powered tarot readings.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="/signup">Create Free Account</Link>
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
      <PricingSection />
      <CTASection />
    </>
  )
}
