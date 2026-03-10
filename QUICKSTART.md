# 🚀 ATB Tarot Ops - Quick Start Guide

## ⏱️ 10-Minute Setup

### Step 1: Install Dependencies (2 minutes)

```bash
npm install
```

### Step 2: Create Supabase Project (3 minutes)

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in:
   - Name: `atb-tarot-ops`
   - Database Password: (save this!)
   - Region: Choose closest to you
4. Wait 2 minutes for database to initialize

### Step 3: Run Database Setup (2 minutes)

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy entire content from `supabase/migrations/001_initial_schema.sql`
4. Paste and click **RUN** (green play button)
5. Should see "Success. No rows returned"
6. Create new query
7. Copy entire content from `supabase/seed.sql`
8. Paste and click **RUN**
9. Should see "Success. 13 rows returned"

### Step 4: Get API Keys (1 minute)

1. In Supabase Dashboard, go to **Settings > API**
2. Copy these 3 values:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public** key (starts with: eyJhbGc...)
   - **service_role** key (starts with: eyJhbGc...)

### Step 5: Configure Environment (1 minute)

1. In VS Code, create file `.env.local` (note the dot at start!)
2. Copy content from `.env.example`
3. Replace the three Supabase values with your keys from Step 4

Your `.env.local` should look like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 6: Create Admin User (1 minute)

1. In Supabase Dashboard, go to **Authentication > Users**
2. Click "Add user" → "Create new user"
3. Enter:
   - Email: your@email.com
   - Password: YourPassword123
   - ✅ Auto Confirm User
4. Click "Create user"
5. **Copy the UUID** from the user list (looks like: 550e8400-e29b-41d4-a716-446655440000)
6. Go back to **SQL Editor**
7. Run this query (replace YOUR_USER_ID and email):

```sql
INSERT INTO admin_profiles (id, email, full_name, role)
VALUES (
  'YOUR_USER_ID_HERE',
  'your@email.com',
  'Your Name',
  'super_admin'
);
```

### Step 7: Start App! 🎉

```bash
npm run dev
```

Open http://localhost:3000

Login with the email/password from Step 6.

---

## ✅ You Should See:

✅ Dashboard with 6 stat cards (all zeros initially)
✅ Sidebar with all modules
✅ Navigation working
✅ No errors in terminal

---

## 🐛 Common Issues

### "Cannot find module 'tailwindcss-animate'"
```bash
npm install tailwindcss-animate
```

### "Your project's URL and Key are required"
- Check `.env.local` exists (with dot!)
- Check you pasted the FULL keys (very long)
- Restart dev server: Ctrl+C then `npm run dev`

### "Cannot login"
- Did you create the user in Supabase Auth?
- Did you add the user to `admin_profiles` table?
- Is the UUID correct (no spaces/quotes)?

### Database errors
- Make sure you ran BOTH SQL files:
  1. `001_initial_schema.sql` (creates tables)
  2. `seed.sql` (adds products/templates)

---

## 📊 What You Get

After setup:

- **6 Products** pre-loaded (R$ 15 to R$ 299)
- **7 Message Templates** ready to use
- **Complete CRM** system
- **AI Reading Generator**
- **WhatsApp Integration** (ready to connect)
- **Reports & Analytics**
- **Task Management**
- **Subscription Tracking**

---

## 🎯 Next Steps

1. **Add test customer**: Go to Customers > Add Customer
2. **Create test order**: Orders > New Order
3. **Generate AI reading**: Readings > Generate with IA
4. **Explore templates**: Templates section
5. **Check reports**: Reports section

---

## 🚀 Deploy to Production

See `DEPLOYMENT.md` for Vercel deployment instructions.

---

## 💡 Need Help?

1. Check terminal for errors
2. Check browser console (F12)
3. Review SETUP.md for detailed info
4. Check Supabase logs in dashboard
