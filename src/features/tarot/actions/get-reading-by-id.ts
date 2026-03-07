'use server'

import { createClient } from '@/lib/supabase/server'

export async function getReadingById(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { reading: null, error: 'Unauthorized' }
  }

  const { data: reading, error } = await supabase
    .from('tarot_readings')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error) {
    return { reading: null, error: error.message }
  }

  return { reading, error: null }
}
