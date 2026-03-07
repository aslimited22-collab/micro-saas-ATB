import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface UpgradeBannerProps {
  className?: string
}

export function UpgradeBanner({ className }: UpgradeBannerProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-amber-500/10 p-6',
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative">
        <h3 className="text-lg font-semibold text-amber-200">Unlock Premium</h3>
        <p className="mt-1 text-sm text-white/60">
          Get unlimited readings, all spreads, and advanced AI interpretations.
        </p>
        <Button asChild size="sm" className="mt-4 bg-amber-600 hover:bg-amber-700">
          <Link href="/dashboard/billing">Upgrade Now</Link>
        </Button>
      </div>
    </div>
  )
}
