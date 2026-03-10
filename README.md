# ATB Tarot Operations System

Internal operations system for ATB Tarot - a WhatsApp-first spiritual services business.

## 🔮 Overview

This is a **backstage system** for managing ATB Tarot's WhatsApp-based spiritual products at scale. It handles:

- Customer relationship management (CRM)
- Product catalog
- Orders and sales tracking
- Subscription management
- Reading delivery workflow
- AI-assisted tarot reading generation
- Message templates
- Task management
- Internal reporting

**Important:** This is NOT a customer-facing application. Customers interact via WhatsApp only. This system is for internal staff operations.

## 🏗 Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Deployment:** Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Git

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd atb-tarot-ops
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Project Settings > API**
3. Copy your project URL and anon key

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Database Migrations

In your Supabase project:

1. Go to **SQL Editor**
2. Create a new query
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Execute the query
5. Then run `supabase/seed.sql` to populate initial products and templates

### 6. Create Your First Admin User

1. Go to **Authentication > Users** in Supabase
2. Click "Add user" > "Create new user"
3. Enter email and password
4. After creating, go to **SQL Editor** and run:

```sql
INSERT INTO admin_profiles (id, email, full_name, role)
VALUES (
  'your-user-id-from-auth-users-table',
  'your@email.com',
  'Your Name',
  'super_admin'
);
```

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and login with your admin credentials.

## 📂 Project Structure

```
atb-tarot-ops/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── (auth)/            # Auth pages (login)
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── layout/            # Layout components (sidebar, header)
│   │   └── shared/            # Shared components
│   ├── lib/
│   │   ├── supabase/          # Supabase clients
│   │   ├── actions/           # Server actions
│   │   ├── constants/         # Enums and constants
│   │   └── utils/             # Utility functions
│   └── types/                 # TypeScript types
├── supabase/
│   ├── migrations/            # Database migrations
│   └── seed.sql              # Seed data
└── public/                    # Static assets
```

## 🎯 Core Features

### Phase 1 (Current)
- ✅ Authentication system
- ✅ Dashboard with stats
- ✅ Customer CRM
- ✅ Products management
- ✅ Orders tracking
- ✅ Customer profiles

### Phase 2 (Next)
- Subscriptions module
- Reading delivery workflow
- AI reading generator
- Message templates
- Task management

### Phase 3 (Future)
- Reports and analytics
- Role-based permissions
- WhatsApp API integration
- Automation workflows

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Admin-only access via Supabase Auth
- Protected routes with middleware
- Environment variables for sensitive data

## 📱 WhatsApp Integration (Future)

This system is designed to integrate with WhatsApp Business API:

1. Receive incoming messages
2. Automatically create/update leads
3. Send reading deliveries
4. Track all conversations
5. Automated reminders and follow-ups

## 🚢 Deployment

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

```bash
npm run build
```

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

### Adding New Components

Use shadcn/ui CLI to add components:

```bash
npx shadcn-ui@latest add [component-name]
```

## 📝 Database Schema

See `supabase/migrations/001_initial_schema.sql` for complete schema definition.

### Main Tables:
- `admin_profiles` - Staff users
- `customers` - Leads and customers
- `products` - Service catalog
- `orders` - Sales and purchases
- `subscriptions` - Recurring plans
- `readings` - Tarot deliveries
- `message_templates` - WhatsApp templates
- `tasks` - Follow-up tasks
- `notes` - Customer notes
- `activity_log` - Audit trail

## 🤝 Contributing

This is an internal system. Contact the project maintainer for contribution guidelines.

## 📄 License

Proprietary - ATB Tarot Internal Use Only

## 🆘 Support

For issues or questions, contact the development team.

---

**Built with 💜 for ATB Tarot's spiritual journey**
