'use server'

import { createClient } from '@/lib/supabase/server'
import { journalEntrySchema } from '@/lib/validations'
import { revalidatePath } from 'next/cache'

type FormState = {
  error?: {
    title?: string[]
    content?: string[]
    general?: string
  }
  success?: boolean
}

export async function updateJournalEntry(
  id: string,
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

  const validated = journalEntrySchema.safeParse({ title, content })
  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  const { error } = await supabase
    .from('journal_entries')
    .update({ title: validated.data.title, content: validated.data.content })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return { error: { general: 'Failed to update entry' } }
  }

  revalidatePath('/dashboard/journal')
  revalidatePath(`/dashboard/journal/${id}`)
  return { success: true }
}
