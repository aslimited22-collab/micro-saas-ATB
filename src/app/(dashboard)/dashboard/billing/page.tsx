import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PLANS } from '@/config/plans'

export const metadata: Metadata = { title: 'Billing' }

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing</h1>
        <p className="mt-1 text-white/60">Manage your subscription and billing</p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Current Plan
            <Badge>Explorer (Free)</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/60">
            You are currently on the free plan with limited features.
          </p>
        </CardContent>
      </Card>

      {/* Upgrade Options */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Upgrade to Premium</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {PLANS.filter((p) => p.id === 'premium').map((plan) => (
            <Card key="monthly" className="p-6 border-purple-500/30">
              <h3 className="font-semibold text-white">Monthly</h3>
              <p className="mt-2 text-3xl font-bold text-white">${plan.price.monthly}<span className="text-sm text-white/50">/mo</span></p>
              <Button className="mt-4 w-full">Subscribe Monthly</Button>
            </Card>
          ))}
          {PLANS.filter((p) => p.id === 'premium').map((plan) => (
            <Card key="yearly" className="p-6 border-amber-500/30">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-white">Yearly</h3>
                <Badge variant="premium">Save {Math.round((1 - plan.price.yearly / (plan.price.monthly * 12)) * 100)}%</Badge>
              </div>
              <p className="mt-2 text-3xl font-bold text-white">${plan.price.yearly}<span className="text-sm text-white/50">/year</span></p>
              <Button className="mt-4 w-full bg-amber-600 hover:bg-amber-700">Subscribe Yearly</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
