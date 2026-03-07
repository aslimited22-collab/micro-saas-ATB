import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ForgotPasswordForm } from '@/features/auth/components'

export const metadata: Metadata = { title: 'Reset Password' }

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md p-2">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Reset Password</CardTitle>
        <CardDescription>Enter your email to receive a reset link</CardDescription>
      </CardHeader>
      <CardContent>
        <ForgotPasswordForm />
        <p className="mt-6 text-center text-sm text-white/50">
          <Link href="/login" className="text-purple-400 hover:text-purple-300">Back to Sign In</Link>
        </p>
      </CardContent>
    </Card>
  )
}
