export const APP_NAME = 'ATB Spiritual Hub'

export const FREE_DAILY_READING_LIMIT = 1
export const FREE_HISTORY_DAYS = 7

export const READING_CATEGORIES = [
  { id: 'love', label: 'Love', emoji: '💜', description: 'Relationships and matters of the heart' },
  { id: 'career', label: 'Career', emoji: '⭐', description: 'Work, goals, and professional growth' },
  { id: 'spirituality', label: 'Spirituality', emoji: '🔮', description: 'Inner growth and spiritual path' },
  { id: 'financial', label: 'Financial', emoji: '💰', description: 'Money, abundance, and prosperity' },
  { id: 'daily', label: 'Daily', emoji: '☀️', description: 'General guidance for your day' },
] as const

export const ROUTES = {
  home: '/',
  about: '/about',
  pricing: '/pricing',
  faq: '/faq',
  contact: '/contact',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  dashboard: '/dashboard',
  readings: '/dashboard/readings',
  newReading: '/dashboard/readings/new',
  journal: '/dashboard/journal',
  account: '/dashboard/account',
  billing: '/dashboard/billing',
  admin: '/admin',
  adminUsers: '/admin/users',
  adminReadings: '/admin/readings',
  adminMetrics: '/admin/metrics',
  adminContent: '/admin/content',
} as const
