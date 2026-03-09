'use server'

import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { forgotPasswordSchema } from '@/lib/validations'

type FormState = {
  error?: {
    email?: string[]
    general?: string
  }
  success?: boolean
  message?: string
}

export async function resetPasswordAction(_prevState: FormState | undefined, formData: FormData): Promise<FormState> {
  const email = formData.get('email') as string

  const validated = forgotPasswordSchema.safeParse({ email })

  if (!validated.success) {
    return { error: z.flattenError(validated.error).fieldErrors }
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(validated.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=/dashboard/account`,
  })

  if (error) {
    return { error: { general: error.message } }
  }

  return { success: true, message: 'Password reset link sent to your email' }
}
