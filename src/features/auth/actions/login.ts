'use server'

import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { loginSchema } from '@/lib/validations'
import { redirect } from 'next/navigation'

type FormState = {
  error?: {
    email?: string[]
    password?: string[]
    general?: string
  }
}

export async function loginAction(_prevState: FormState | undefined, formData: FormData): Promise<FormState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const validated = loginSchema.safeParse({ email, password })

  if (!validated.success) {
    return { error: z.flattenError(validated.error).fieldErrors }
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: validated.data.email,
    password: validated.data.password,
  })

  if (error) {
    return { error: { general: 'Invalid email or password' } }
  }

  redirect('/dashboard')
}
