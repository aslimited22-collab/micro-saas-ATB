'use server'

import { createClient } from '@/lib/supabase/server'
import { readingRequestSchema } from '@/lib/validations'
import { drawCards, getSpreadCardCount, generateMockInterpretation } from '../engine'
import { redirect } from 'next/navigation'

type FormState = {
  error?: {
    category?: string[]
    question?: string[]
    general?: string
  }
}

export async function createReadingAction(
  _prevState: FormState | undefined,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: { general: 'You must be logged in' } }
  }

  const category = formData.get('category') as string
  const question = formData.get('question') as string || undefined
  const spreadId = formData.get('spreadId') as string || 'three-card'

  const validated = readingRequestSchema.safeParse({ category, question, spreadId })

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  // Check daily reading limit for free users
  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (subscription?.plan === 'free') {
    const today = new Date().toISOString().split('T')[0]
    const { count } = await supabase
      .from('tarot_readings')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .gte('created_at', `${today}T00:00:00`)

    if ((count ?? 0) >= 1) {
      return { error: { general: 'Daily reading limit reached. Upgrade to Premium for unlimited readings.' } }
    }
  }

  // Draw cards
  const cardCount = getSpreadCardCount(validated.data.spreadId || 'three-card')
  const cards = drawCards(cardCount)
  const isPremium = validated.data.spreadId === 'celtic-cross'

  // Generate interpretation
  const interpretation = generateMockInterpretation(
    cards,
    validated.data.category,
    validated.data.question
  )

  // Save reading to database
  const { data: reading, error } = await supabase
    .from('tarot_readings')
    .insert({
      user_id: user.id,
      category: validated.data.category,
      question: validated.data.question || null,
      cards: JSON.parse(JSON.stringify(cards)),
      interpretation,
      is_premium: isPremium,
    })
    .select()
    .single()

  if (error) {
    return { error: { general: 'Failed to save reading' } }
  }

  redirect(`/dashboard/readings/${reading.id}`)
}
