import type { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'

export const metadata: Metadata = { title: 'FAQ' }

const faqs = [
  {
    question: 'How does AI tarot reading work?',
    answer: 'Our system uses a genuine random card draw algorithm, then an advanced AI model interprets the cards in context of your question, creating a personalized and insightful reading.',
  },
  {
    question: 'Is this a replacement for professional guidance?',
    answer: 'No. ATB Spiritual Hub is for entertainment, self-reflection, and personal growth. For serious life decisions, please consult qualified professionals.',
  },
  {
    question: 'How many free readings do I get?',
    answer: 'Free users get 1 reading per day with access to single card and three-card spreads. Premium users get unlimited readings with all spreads.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes! You can cancel anytime from your billing dashboard. Your premium access continues until the end of your billing period.',
  },
  {
    question: 'Is my data private?',
    answer: 'Absolutely. Your readings and journal entries are encrypted and visible only to you. We never share your personal data with third parties.',
  },
  {
    question: 'What tarot deck do you use?',
    answer: 'We use the traditional Rider-Waite-Smith tarot system with all 78 cards (22 Major Arcana and 56 Minor Arcana), providing the most comprehensive readings possible.',
  },
]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg text-white/60">Everything you need to know</p>
      </div>
      <div className="mt-12 space-y-4">
        {faqs.map((faq) => (
          <Card key={faq.question} className="p-6">
            <h3 className="font-semibold text-white">{faq.question}</h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">{faq.answer}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
