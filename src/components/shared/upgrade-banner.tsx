import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getTranslations, type Locale } from '@/config/i18n'

type BannerContext = 'general' | 'reading-limit' | 'spread-locked' | 'history-limit'

interface UpgradeBannerProps {
  className?: string
  context?: BannerContext
  locale?: Locale
}

export function UpgradeBanner({
  className,
  context = 'general',
  locale = 'pt-br',
}: UpgradeBannerProps) {
  const t = getTranslations(locale)

  const contextMap: Record<BannerContext, { title: string; description: string; cta: string }> = {
    general: t.upgrade.general,
    'reading-limit': t.upgrade.readingLimit,
    'spread-locked': t.upgrade.spreadLocked,
    'history-limit': t.upgrade.historyLimit,
  }

  const content = contextMap[context]

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-amber-500/10 p-6',
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative">
        <h3 className="text-lg font-semibold text-amber-200">{content.title}</h3>
        <p className="mt-1 text-sm text-white/60">{content.description}</p>
        <Button asChild size="sm" className="mt-4 bg-amber-600 hover:bg-amber-700">
          <Link href="/dashboard/billing">{content.cta}</Link>
        </Button>
      </div>
    </div>
  )
}
