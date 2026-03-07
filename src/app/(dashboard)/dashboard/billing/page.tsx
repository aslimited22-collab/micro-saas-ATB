import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { PricingCards } from '@/features/billing/components'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createPortalSession } from '@/features/billing/actions'
import { redirect } from 'next/navigation'

export const metadata: Metadata = { title: 'Billing' }

async function handleManageSubscription() {
  'use server'
  const { url } = await createPortalSession()
  if (url) redirect(url)
}

export default async function BillingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const currentPlan = subscription?.plan || 'free'
  const isPremium = currentPlan === 'premium' && subscription?.status === 'active'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Subscription</h1>
        <p className="mt-1 text-white/60">Manage your subscription and billing</p>
      </div>

      {/* Current Plan Status */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Current Plan</h2>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={isPremium ? 'premium' : 'default'}>
                {isPremium ? 'Premium' : 'Free'}
              </Badge>
              {subscription?.status && subscription.status !== 'active' && (
                <Badge variant="outline">{subscription.status}</Badge>
              )}
            </div>
            {isPremium && subscription?.current_period_end && (
              <p className="text-sm text-white/60 mt-2">
                Renews on {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            )}
          </div>
          {isPremium && (
            <form action={handleManageSubscription}>
              <Button variant="outline" type="submit">
                Manage Subscription
              </Button>
            </form>
          )}
        </div>
      </Card>

      {/* Pricing Cards */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Available Plans</h2>
        <PricingCards currentPlan={currentPlan} />
      </div>
    </div>
  )
}
