'use server'

import { createClient } from '@/lib/supabase/server'

export async function getJournalEntries() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { entries: [], error: 'Unauthorized' }
  }

  const { data: entries, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return { entries: [], error: error.message }
  }

  return { entries, error: null }
}
