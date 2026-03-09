'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { loginAction } from '../actions'
import { Button } from '@/components/ui/button'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Signing in...' : 'Sign In'}
    </Button>
  )
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.error?.general && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
          {state.error.general}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
          placeholder="you@example.com"
          required
        />
        {state?.error?.email && (
          <p className="mt-1 text-xs text-red-400">{state.error.email[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-1.5">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
          placeholder="••••••••"
          required
        />
        {state?.error?.password && (
          <p className="mt-1 text-xs text-red-400">{state.error.password[0]}</p>
        )}
      </div>

      <SubmitButton />
    </form>
  )
}
