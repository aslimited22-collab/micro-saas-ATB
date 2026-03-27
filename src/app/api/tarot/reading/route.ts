import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { readingRequestSchema } from '@/lib/validations'
import { rateLimit } from '@/lib/rate-limit'
import { drawCards, getSpreadCardCount, generateInterpretation } from '@/features/tarot/engine'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Rate limit: 10 requests per minute per user
    const { success: withinLimit } = rateLimit(`reading:${user.id}`, 10, 60_000)
    if (!withinLimit) {
      return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
    }

    const body = await request.json()
    const parsed = readingRequestSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { category, question, spreadId } = parsed.data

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
        return NextResponse.json(
          { error: 'Daily reading limit reached. Upgrade to Premium for unlimited readings.' },
          { status: 429 }
        )
      }
    }

    // Draw cards
    const cardCount = getSpreadCardCount(spreadId || 'three-card')
    const cards = drawCards(cardCount)
    const isPremium = spreadId === 'celtic-cross'

    // Generate AI-powered interpretation
    const interpretation = await generateInterpretation(cards, category, question)

    // Save reading to database
    const { data: reading, error } = await supabase
      .from('tarot_readings')
      .insert({
        user_id: user.id,
        category,
        question: question || null,
        cards: JSON.parse(JSON.stringify(cards)),
        interpretation,
        is_premium: isPremium,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: 'Failed to save reading' }, { status: 500 })
    }

    return NextResponse.json({ reading })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
