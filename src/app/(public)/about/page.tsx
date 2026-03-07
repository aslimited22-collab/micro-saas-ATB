import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="text-4xl font-bold text-white">About ATB Spiritual Hub</h1>
      <div className="mt-8 space-y-6 text-white/70 leading-relaxed">
        <p>
          ATB Spiritual Hub is a modern platform that bridges ancient wisdom with
          cutting-edge AI technology to provide personalized spiritual guidance.
        </p>
        <p>
          Born from a passion for making spiritual tools accessible to everyone,
          we combine the timeless art of tarot reading with artificial intelligence
          to create deeply personal, meaningful experiences.
        </p>
        <h2 className="text-2xl font-semibold text-white pt-4">Our Mission</h2>
        <p>
          To empower individuals on their spiritual journey through accessible,
          personalized, and insightful guidance — available anytime, anywhere.
        </p>
        <h2 className="text-2xl font-semibold text-white pt-4">How It Works</h2>
        <p>
          Our AI has been trained on extensive tarot knowledge, symbolism, and
          interpretive frameworks. When you draw cards, our system creates a
          unique, personalized reading that speaks directly to your question and
          life circumstances.
        </p>
      </div>
    </div>
  )
}
