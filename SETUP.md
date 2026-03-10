# Quick Setup Guide - ATB Tarot Ops

## ⚡ Quick Start (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Supabase
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to be ready (2-3 minutes)

### Step 3: Run Database Migration
1. In Supabase, go to **SQL Editor**
2. Copy everything from `supabase/migrations/001_initial_schema.sql`
3. Paste and click **RUN**
4. Then copy everything from `supabase/seed.sql`
5. Paste and click **RUN**

### Step 4: Get Your Credentials
1. In Supabase, go to **Settings > API**
2. Copy:
   - Project URL
   - `anon` `public` key
   - `service_role` `secret` key

### Step 5: Configure Environment
1. Copy `.env.example` to `.env.local`
2. Paste your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 6: Create Admin User
1. In Supabase, go to **Authentication > Users**
2. Click **Add user > Create new user**
3. Enter your email and password
4. Copy the user ID from the list
5. Go to **SQL Editor** and run:

```sql
INSERT INTO admin_profiles (id, email, full_name, role)
VALUES (
  'paste-your-user-id-here',
  'your@email.com',
  'Your Name',
  'super_admin'
);
```

### Step 7: Start Development
```bash
npm run dev
```

Go to http://localhost:3000 and login! 🎉

## 📋 What You Get

After setup, you'll have:

✅ **6 Products** pre-loaded:
- Pergunta Única (R$ 15)
- Leitura de Amor (R$ 35)
- Leitura de Compatibilidade (R$ 45)
- Orientação Semanal (R$ 25)
- Plano Mensal (R$ 99)
- Plano VIP Espiritual (R$ 299)

✅ **7 Message Templates** ready to use:
- Primeiro Contato
- Confirmação de Pagamento
- Leitura Pronta
- Renovação de Assinatura
- Acompanhamento de Pagamento
- Convite VIP
- Reativação

✅ **Complete CRM** with:
- Customer management
- Lead tracking
- Status pipeline
- Notes system

✅ **Operations Dashboard** showing:
- Total customers
- Active subscriptions
- Pending orders
- Pending deliveries
- New leads
- Monthly revenue

## 🚨 Common Issues

### "Cannot find module" errors
Run `npm install` again. The TypeScript errors will disappear once dependencies are installed.

### Can't login
Make sure you:
1. Created the user in Supabase Auth
2. Added the user to `admin_profiles` table
3. Used the correct user ID (UUID from auth.users)

### Database errors
Make sure you ran BOTH migration files:
1. `001_initial_schema.sql` (creates tables)
2. `seed.sql` (adds products and templates)

### Environment variables not working
- Make sure the file is named `.env.local` (not `.env`)
- Restart the dev server after changing env vars
- Check for extra spaces in the values

## 🎯 Next Steps

1. **Add your first customer**: Go to Customers > Add Customer
2. **Create an order**: Select customer, choose product, process
3. **Explore the system**: Navigate through all sections
4. **Customize products**: Edit or add new spiritual products
5. **Modify templates**: Adapt message templates to your style

## 🔐 Security Notes

- Never commit `.env.local` to git (already in .gitignore)
- Keep your service role key secret
- Change default passwords immediately
- Enable 2FA on Supabase account

## 💡 Tips

- Use **Cmd/Ctrl + K** to search in Supabase SQL Editor
- Keep browser console open during dev for error messages
- Test with real WhatsApp numbers (include country code)
- Use tags to segment customers effectively

## 📞 Need Help?

1. Check TypeScript errors in VS Code
2. Check browser console for runtime errors
3. Check Supabase logs for database issues
4. Review the full README.md for detailed docs

---

**Ready to scale ATB Tarot! 🔮✨**
