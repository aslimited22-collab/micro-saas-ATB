export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string | null
          email: string
          avatar_url: string | null
          role: 'user' | 'admin'
          locale: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name?: string | null
          email: string
          avatar_url?: string | null
          role?: 'user' | 'admin'
          locale?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string
          avatar_url?: string | null
          role?: 'user' | 'admin'
          locale?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: 'free' | 'premium'
          status: 'active' | 'canceled' | 'past_due' | 'trialing'
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          current_period_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan?: 'free' | 'premium'
          status?: 'active' | 'canceled' | 'past_due' | 'trialing'
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          plan?: 'free' | 'premium'
          status?: 'active' | 'canceled' | 'past_due' | 'trialing'
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          updated_at?: string
        }
      }
      tarot_readings: {
        Row: {
          id: string
          user_id: string
          category: 'love' | 'career' | 'spirituality' | 'financial' | 'daily'
          question: string | null
          cards: Json
          interpretation: string
          is_premium: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category: 'love' | 'career' | 'spirituality' | 'financial' | 'daily'
          question?: string | null
          cards: Json
          interpretation: string
          is_premium?: boolean
          created_at?: string
        }
        Update: {
          category?: 'love' | 'career' | 'spirituality' | 'financial' | 'daily'
          question?: string | null
          cards?: Json
          interpretation?: string
          is_premium?: boolean
        }
      }
      journal_entries: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          linked_reading_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content: string
          linked_reading_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          content?: string
          linked_reading_id?: string | null
          updated_at?: string
        }
      }
      admin_metrics: {
        Row: {
          id: string
          metric_key: string
          metric_value: number
          created_at: string
        }
        Insert: {
          id?: string
          metric_key: string
          metric_value: number
          created_at?: string
        }
        Update: {
          metric_key?: string
          metric_value?: number
        }
      }
    }
  }
}
