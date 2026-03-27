'use server'

import { createClient } from '@/lib/supabase/server'

export async function getJournalEntryById(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { entry: null, error: 'Unauthorized' }
  }

  const { data: entry, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error) {
    return { entry: null, error: error.message }
  }

  return { entry, error: null }
}
