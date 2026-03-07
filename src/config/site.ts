export const siteConfig = {
  name: 'ATB Spiritual Hub',
  tagline: 'Personalized spiritual guidance powered by AI',
  description:
    'Discover your path with AI-powered tarot readings, spiritual journaling, and personalized guidance. Your modern gateway to self-discovery.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  creator: 'ATB Tarot',
  links: {
    instagram: 'https://instagram.com/atbtarot',
    youtube: 'https://youtube.com/@atbtarot',
  },
} as const

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const

export const dashboardLinks = [
  { href: '/dashboard', label: 'Overview', icon: 'LayoutDashboard' },
  { href: '/dashboard/readings', label: 'Readings', icon: 'Sparkles' },
  { href: '/dashboard/journal', label: 'Journal', icon: 'BookOpen' },
  { href: '/dashboard/account', label: 'Account', icon: 'User' },
  { href: '/dashboard/billing', label: 'Billing', icon: 'CreditCard' },
] as const

export const adminLinks = [
  { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/admin/users', label: 'Users', icon: 'Users' },
  { href: '/admin/readings', label: 'Readings', icon: 'Sparkles' },
  { href: '/admin/metrics', label: 'Metrics', icon: 'BarChart3' },
  { href: '/admin/content', label: 'Content', icon: 'FileText' },
] as const
