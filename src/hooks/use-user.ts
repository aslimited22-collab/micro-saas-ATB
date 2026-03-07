'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { UserProfile, Subscription } from '@/types'
import type { User } from '@supabase/supabase-js'

interface UseUserReturn {
  user: User | null
  profile: UserProfile | null
  subscription: Subscription | null
  isLoading: boolean
  isPremium: boolean
  isAdmin: boolean
  refresh: () => Promise<void>
}

export function useUser(): UseUserReturn {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const supabase = createClient()

  async function fetchUserData() {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)

      if (!authUser) {
        setProfile(null)
        setSubscription(null)
        return
      }

      const [profileRes, subRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', authUser.id).single(),
        supabase.from('subscriptions').select('*').eq('user_id', authUser.id).single(),
      ])

      if (profileRes.data) {
        setProfile({
          id: profileRes.data.id,
          name: profileRes.data.name,
          email: profileRes.data.email,
          avatarUrl: profileRes.data.avatar_url,
          role: profileRes.data.role,
          locale: profileRes.data.locale,
        })
      }

      if (subRes.data) {
        setSubscription({
          id: subRes.data.id,
          userId: subRes.data.user_id,
          plan: subRes.data.plan,
          status: subRes.data.status,
          currentPeriodEnd: subRes.data.current_period_end,
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUserData()

    const { data: { subscription: authSub } } = supabase.auth.onAuthStateChange(() => {
      fetchUserData()
    })

    return () => authSub.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    user,
    profile,
    subscription,
    isLoading,
    isPremium: subscription?.plan === 'premium' && subscription?.status === 'active',
    isAdmin: profile?.role === 'admin',
    refresh: fetchUserData,
  }
}
