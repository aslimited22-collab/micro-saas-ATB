'use server'

import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { signupSchema } from '@/lib/validations'
import { redirect } from 'next/navigation'

type FormState = {
  error?: {
    name?: string[]
    email?: string[]
    password?: string[]
    confirmPassword?: string[]
    general?: string
  }
  success?: boolean
  message?: string
}

export async function signupAction(_prevState: FormState | undefined, formData: FormData): Promise<FormState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  const validated = signupSchema.safeParse({ name, email, password, confirmPassword })

  if (!validated.success) {
    return { error: z.flattenError(validated.error).fieldErrors }
  }

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
    options: {
      data: {
        name: validated.data.name,
      },
    },
  })

  if (error) {
    return { error: { general: error.message } }
  }

  if (!data.user) {
    return { error: { general: 'Failed to create account' } }
  }

  // Email confirmation required — user must verify before signing in
  if (data.user.identities?.length === 0) {
    return {
      success: true,
      message: 'Please check your email to confirm your account before signing in.',
    }
  }

  redirect('/dashboard')
}
