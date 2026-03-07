# ATB Spiritual Hub

**Personalized spiritual guidance powered by AI**

A modern SaaS platform that combines the ancient wisdom of tarot with AI-powered interpretations, spiritual journaling, and subscription-based premium features.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Auth & Database:** Supabase
- **Payments:** Stripe
- **Validation:** Zod + React Hook Form
- **Icons:** Lucide React
- **UI Primitives:** Custom components (shadcn-inspired)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (public)/           # Public pages (home, about, pricing, faq, contact)
│   ├── (auth)/             # Auth pages (login, signup, forgot-password)
│   ├── (dashboard)/        # User dashboard (readings, journal, account, billing)
│   ├── (admin)/            # Admin panel (users, readings, metrics, content)
│   └── api/                # API routes (auth, tarot, stripe)
├── components/
│   ├── ui/                 # Base UI components (button, card, input, etc.)
│   ├── layout/             # Layout components (navbar, footer, sidebars)
│   └── shared/             # Shared components (empty/loading/error states)
├── features/
│   └── tarot/
│       ├── data/           # Tarot card catalog (22 Major Arcana)
│       └── engine/         # Card drawing + interpretation engine
├── config/                 # App config (site, plans, constants, routes)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (supabase, stripe, validations, utils)
├── types/                  # TypeScript type definitions
└── middleware.ts            # Auth route protection
supabase/
├── migrations/             # Database schema (SQL)
└── seed/                   # Seed data
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account (free tier works)
- Stripe account (test mode)

### 1. Clone and Install

```bash
git clone https://github.com/aslimited/atb-spiritual-hub.git
cd atb-spiritual-hub
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Your app URL (default: `http://localhost:3000`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (for webhooks) |
| `STRIPE_SECRET_KEY` | Stripe secret key (use test key) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_PREMIUM_MONTHLY_PRICE_ID` | Stripe price ID for monthly plan |
| `STRIPE_PREMIUM_YEARLY_PRICE_ID` | Stripe price ID for yearly plan |

### 3. Set Up Supabase

1. Create a new Supabase project
2. Go to **SQL Editor** and run the migration file: `supabase/migrations/001_initial_schema.sql`
3. Optionally run the seed: `supabase/seed/seed.sql`
4. Copy your project URL and keys to `.env.local`

### 4. Set Up Stripe

1. Create a Stripe account and enable test mode
2. Create a product with two prices (monthly: $9.99, yearly: $79.99)
3. Copy the price IDs to `.env.local`
4. Set up a webhook endpoint pointing to `/api/stripe/webhook`
5. Listen for events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

### MVP (Current)

- Landing page with hero, features, pricing, FAQ
- User authentication (signup, login, password reset)
- User dashboard with reading history and stats
- AI-ready tarot reading engine with 22 Major Arcana cards
- Multiple spread types (single card, three-card, celtic cross)
- 5 reading categories (love, career, spirituality, financial, daily)
- Spiritual journal with reading linking
- Subscription management (free/premium plans)
- Stripe integration for payments
- Admin panel with user/reading/metrics management
- Route protection with middleware
- Role-based access control (user/admin)
- Free plan limits (1 reading/day, 7-day history)

### Planned Features

- AI interpretation via OpenAI/Anthropic API
- Complete 78-card tarot deck (Minor Arcana)
- Multi-language support (i18n)
- Multi-currency support
- User onboarding flow
- Email marketing integration
- Push notifications
- Mobile app (React Native)
- Analytics dashboard
- Referral system
- Gamification
- Affiliate program
- Video/audio content
- Love compatibility readings
- Numerology and astrology modules

## Business Model

| Plan | Price | Features |
|------|-------|----------|
| **Explorer** (Free) | $0 | 1 reading/day, basic spreads, 7-day history |
| **Mystic** (Premium) | $9.99/mo or $79.99/yr | Unlimited readings, all spreads, full history, advanced AI |

## Architecture Decisions

- **App Router** for server components and streaming
- **Route groups** `(public)`, `(auth)`, `(dashboard)`, `(admin)` for clean layout separation
- **Supabase RLS** for row-level security on all tables
- **Auto profile creation** via database trigger on user signup
- **Middleware** for auth route protection and admin role checking
- **Domain-driven** folder structure (`features/tarot`, `features/journal`, etc.)
- **Zod schemas** shared between client and server for validation

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## License

Private - All rights reserved.

---

Built with purpose by **ATB Tarot**
