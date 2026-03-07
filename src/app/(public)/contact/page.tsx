import type { Metadata } from 'next'
import { Card } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white">Contact Us</h1>
        <p className="mt-4 text-lg text-white/60">We would love to hear from you</p>
      </div>
      <Card className="mt-12 p-8">
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">Name</label>
            <input
              id="name"
              type="text"
              className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">Email</label>
            <input
              id="email"
              type="email"
              className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">Message</label>
            <textarea
              id="message"
              rows={5}
              className="flex w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
              placeholder="How can we help?"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-purple-600 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
          >
            Send Message
          </button>
        </form>
      </Card>
    </div>
  )
}
