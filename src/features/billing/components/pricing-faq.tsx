'use client'

import { useState } from 'react'
import { getTranslations, type Locale } from '@/config/i18n'

interface PricingFaqProps {
  locale?: Locale
}

export function PricingFaq({ locale = 'pt-br' }: PricingFaqProps) {
  const t = getTranslations(locale)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div>
      <h2 className="mb-8 text-center text-2xl font-bold text-white sm:text-3xl">{t.faq.title}</h2>
      <div className="mx-auto max-w-3xl space-y-3">
        {t.faq.items.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border border-white/10 bg-white/5 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="text-sm font-medium text-white">{item.question}</span>
              <svg
                className={`h-4 w-4 shrink-0 text-white/40 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4">
                <p className="text-sm leading-relaxed text-white/60">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
