# 🔮 ATB Spiritual Hub - Setup Guide

## 📋 Prerequisites

- Node.js 18+ installed
- npm package manager
- Supabase account (free tier works)
- Stripe account (test mode)

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the `.env.local` file and fill in your credentials:

```bash
# File is already created, just fill in the values
```

**Required Variables:**

| Variable | Where to Get It | Description |
|----------|----------------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API | Your project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Project Settings → API | Service role key (keep secret!) |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys | Secret key (test mode) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → Developers → API keys | Publishable key |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Developers → Webhooks | Signing secret |
| `STRIPE_PREMIUM_MONTHLY_PRICE_ID` | Stripe Dashboard → Products | Monthly price ID |
| `STRIPE_PREMIUM_YEARLY_PRICE_ID` | Stripe Dashboard → Products | Yearly price ID |

---

## 🗄️ Database Setup (Supabase)

### Step 1: Create Tables

1. Go to Supabase Dashboard
2. Navigate to **SQL Editor**
3. Copy and execute the migration file: `supabase/migrations/001_initial_schema.sql`
4. This creates all necessary tables and triggers

### Step 2: Seed Initial Data (Optional)

Run the seed file: `supabase/seed/seed.sql`

This creates a test user and sample data.

---

## 💳 Stripe Setup

### Step 1: Create Product

1. Go to Stripe Dashboard → Products → Add Product
2. Create a product called **"ATB Spiritual Hub Premium"**

### Step 2: Add Pricing

Add two prices:
- **Monthly**: $9.99/month (recurring)
- **Yearly**: $79.99/year (recurring)

Copy the price IDs and add to `.env.local`

### Step 3: Configure Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `http://localhost:3000/api/stripe/webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy webhook signing secret to `.env.local`

**For Production:**
Use your production URL: `https://yourdomain.com/api/stripe/webhook`

---

## 🏃 Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✅ Verify Setup

### Test Authentication

1. Go to `/signup`
2. Create an account
3. Check Supabase Dashboard → Authentication → Users

### Test Tarot Reading

1. Login to dashboard
2. Go to `/dashboard/readings/new`
3. Select category, spread, and question
4. Draw cards
5. View interpretation

### Test Stripe (use test card)

1. Go to `/dashboard/billing`
2. Click "Upgrade to Premium"
3. Use test card: `4242 4242 4242 4242`
4. Any future date for expiry
5. Any 3 digits for CVC

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/           # Landing pages
│   ├── (auth)/             # Auth pages + callback
│   ├── (dashboard)/        # User dashboard
│   └── api/                # API routes
├── features/               # Feature modules
│   ├── auth/               # ✅ Login, signup, logout
│   ├── tarot/              # ✅ Readings engine + UI
│   ├── journal/            # ✅ Journal CRUD
│   └── billing/            # ✅ Stripe integration
├── components/
│   ├── ui/                 # Base components
│   ├── layout/             # Layouts (navbar, sidebar)
│   └── shared/             # Shared (empty/error states)
├── config/                 # App configuration
├── lib/                    # Utilities
└── types/                  # TypeScript types
```

---

## 🎯 What's Implemented

### ✅ Core Features

- **Authentication** - Signup, login, logout, password reset
- **Tarot Readings** - 22 Major Arcana, 3 spreads, 5 categories
- **Journal** - Create and view journal entries
- **Billing** - Stripe subscriptions (free/premium)
- **Dashboard** - User dashboard with readings & stats
- **Admin Panel** - Basic admin interface (pages ready)

### ✅ Technical

- Server Actions for all forms
- Row-Level Security (RLS) on Supabase
- Stripe webhook handler
- Middleware for auth protection
- TypeScript throughout
- Zod validation

---

## 🚧 What's Next (Future Enhancements)

### High Priority

1. **AI Integration**
   - Replace mock interpretations with OpenAI/Anthropic
   - Personalized readings based on user history

2. **Minor Arcana**
   - Add remaining 56 cards (currently only 22 Major Arcana)

3. **Admin Actions**
   - Implement admin CRUD operations
   - User management
   - Content management

### Nice to Have

- Email notifications (Resend/SendGrid)
- Multi-language support (i18n)
- Mobile app (React Native)
- Analytics dashboard
- Export readings to PDF
- Social sharing

---

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Database Connection Issues

- Check Supabase URL and keys in `.env.local`
- Verify RLS policies are enabled
- Check Supabase project status

### Stripe Webhook Not Working

- Use Stripe CLI for local testing:
  ```bash
  stripe listen --forward-to localhost:3000/api/stripe/webhook
  ```
- Update `STRIPE_WEBHOOK_SECRET` with CLI secret

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🤝 Support

For issues or questions:
1. Check this guide first
2. Review error messages carefully
3. Check Supabase/Stripe dashboards
4. Contact support

---

**Built with ❤️ by ATB Tarot**
