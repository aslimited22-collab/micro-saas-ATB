'use server'

import { createClient } from '@/lib/supabase/server'
import { journalEntrySchema } from '@/lib/validations'
import { redirect } from 'next/navigation'

type FormState = {
  error?: {
    title?: string[]
    content?: string[]
    general?: string
  }
}

export async function createJournalEntry(
  _prevState: FormState | undefined,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: { general: 'You must be logged in' } }
  }

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const linkedReadingId = formData.get('linkedReadingId') as string || null

  const validated = journalEntrySchema.safeParse({ title, content, linkedReadingId })

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  const { error } = await supabase
    .from('journal_entries')
    .insert({
      user_id: user.id,
      title: validated.data.title,
      content: validated.data.content,
      linked_reading_id: validated.data.linkedReadingId || null,
    })

  if (error) {
    return { error: { general: 'Failed to save journal entry' } }
  }

  redirect('/dashboard/journal')
}
