'use client'

import { useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import Link from 'next/link'
import { createReadingAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { READING_CATEGORIES } from '@/config/constants'
import { SPREADS } from '@/types/tarot'
import { getTranslations } from '@/config/i18n'

const t = getTranslations('pt-br')

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending ? t.reading.drawingCards : t.reading.drawCards}
    </Button>
  )
}

function DailyLimitReachedCard() {
  return (
    <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-amber-500/10 p-8 text-center">
      <div className="text-4xl">🔮</div>
      <h3 className="mt-4 text-xl font-bold text-amber-200">{t.reading.dailyLimitReached}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
        {t.reading.dailyLimitDescription}
      </p>

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button asChild className="bg-amber-600 hover:bg-amber-700">
          <Link href="/dashboard/billing">{t.pricing.upgradeNow}</Link>
        </Button>
      </div>

      <p className="mt-4 text-xs text-white/40">{t.reading.comeBackTomorrow}</p>
    </Card>
  )
}

export function ReadingForm() {
  const [state, formAction] = useFormState(createReadingAction, undefined)
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedSpread, setSelectedSpread] = useState<string>('three-card')

  // Check if daily limit was reached
  if (state?.error?.general === 'DAILY_LIMIT_REACHED') {
    return <DailyLimitReachedCard />
  }

  return (
    <form action={formAction} className="space-y-8">
      {state?.error?.general && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {state.error.general}
        </div>
      )}

      {/* Category Selection */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">{t.reading.chooseCategory}</h2>
        <input type="hidden" name="category" value={selectedCategory} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {READING_CATEGORIES.map((cat) => (
            <Card
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer p-5 transition-all hover:border-purple-500/30 hover:bg-white/5 ${
                selectedCategory === cat.id ? 'border-purple-500 bg-white/10' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <h3 className="font-medium text-white">{cat.label}</h3>
                  <p className="text-xs text-white/50">{cat.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        {state?.error?.category && (
          <p className="mt-2 text-sm text-red-400">{state.error.category[0]}</p>
        )}
      </div>

      {/* Spread Selection */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">{t.reading.chooseSpread}</h2>
        <input type="hidden" name="spreadId" value={selectedSpread} />
        <div className="grid gap-3 sm:grid-cols-3">
          {SPREADS.map((spread) => (
            <Card
              key={spread.id}
              onClick={() => setSelectedSpread(spread.id)}
              className={`cursor-pointer p-5 transition-all hover:border-purple-500/30 hover:bg-white/5 ${
                selectedSpread === spread.id ? 'border-purple-500 bg-white/10' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-white">{spread.name}</h3>
                {spread.isPremium && <Badge variant="premium">Premium</Badge>}
              </div>
              <p className="mt-1 text-xs text-white/50">{spread.description}</p>
              <p className="mt-2 text-xs text-purple-400">{spread.positions.length} cards</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Question */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">{t.reading.yourQuestion}</h2>
        <textarea
          name="question"
          className="flex min-h-[100px] w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
          placeholder={t.reading.questionPlaceholder}
          maxLength={500}
        />
        {state?.error?.question && (
          <p className="mt-2 text-sm text-red-400">{state.error.question[0]}</p>
        )}
      </div>

      {/* Submit */}
      <div className="flex gap-3">
        <SubmitButton />
      </div>
    </form>
  )
}
