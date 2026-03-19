import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getTranslations, type Locale } from '@/config/i18n'

interface PremiumReadingTeaserProps {
  locale?: Locale
}

export function PremiumReadingTeaser({ locale = 'pt-br' }: PremiumReadingTeaserProps) {
  const t = getTranslations(locale)

  return (
    <Card className="relative overflow-hidden border-purple-500/30 p-6">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent" />
      <div className="relative">
        <h3 className="text-lg font-semibold text-purple-300">{t.premiumTeaser.title}</h3>

        {/* Blurred preview content */}
        <div className="relative mt-4">
          <div className="select-none space-y-2" style={{ filter: 'blur(4px)' }}>
            <p className="text-sm text-white/70">
              Esta leitura revela padrões profundos em seu caminho espiritual. As cartas indicam uma
              fase de transformação significativa, especialmente nas áreas de crescimento pessoal e
              autoconhecimento. A combinação das energias presentes sugere...
            </p>
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded" />
        </div>

        <p className="mt-4 text-sm text-white/60">{t.premiumTeaser.description}</p>

        <Button asChild size="sm" className="mt-4 bg-purple-600 hover:bg-purple-700">
          <Link href="/dashboard/billing">{t.premiumTeaser.cta}</Link>
        </Button>
      </div>
    </Card>
  )
}
