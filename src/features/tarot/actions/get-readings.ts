'use server'

import { createClient } from '@/lib/supabase/server'

export async function getUserReadings() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { readings: [], error: 'Unauthorized' }
  }

  const { data: readings, error } = await supabase
    .from('tarot_readings')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return { readings: [], error: error.message }
  }

  return { readings, error: null }
}
