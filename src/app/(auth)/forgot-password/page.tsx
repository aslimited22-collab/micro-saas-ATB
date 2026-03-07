import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Reset Password' }

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md p-2">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Reset Password</CardTitle>
        <CardDescription>Enter your email to receive a reset link</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              placeholder="you@example.com"
              required
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-purple-600 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
          >
            Send Reset Link
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-white/50">
          <Link href="/login" className="text-purple-400 hover:text-purple-300">Back to Sign In</Link>
        </p>
      </CardContent>
    </Card>
  )
}
