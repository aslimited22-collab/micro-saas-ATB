# 🚀 Deployment Guide - Vercel

## Prerequisites

- GitHub account
- Vercel account (free tier is fine)
- Supabase project already set up

## Step-by-Step Deployment

### 1. Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ATB Tarot Ops"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/atb-tarot-ops.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

### 3. Add Environment Variables

In Vercel project settings, add these environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI...
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

**Important:** 
- Update `NEXT_PUBLIC_APP_URL` to your Vercel domain
- DO NOT commit these to GitHub

### 4. Deploy

Click "Deploy"

Wait 2-3 minutes for build to complete.

### 5. Configure Supabase for Production

1. In Supabase Dashboard, go to **Authentication > URL Configuration**
2. Add your Vercel URL to **Site URL**: `https://your-app.vercel.app`
3. Add to **Redirect URLs**: `https://your-app.vercel.app/**`

### 6. Test

Visit your Vercel URL and test login!

---

## WhatsApp Webhook Setup (Phase 3)

Once deployed, configure WhatsApp webhook:

1. Get your Vercel URL: `https://your-app.vercel.app`
2. In Meta Developer Console:
   - Webhook URL: `https://your-app.vercel.app/api/webhooks/whatsapp`
   - Verify Token: (set in env as `WHATSAPP_VERIFY_TOKEN`)
3. Subscribe to `messages` event

---

## Environment Variables Reference

```bash
# Required
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=

# Optional - AI
OPENAI_API_KEY=
# or
ANTHROPIC_API_KEY=

# Optional - WhatsApp
WHATSAPP_API_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_BUSINESS_ACCOUNT_ID=
WHATSAPP_VERIFY_TOKEN=
```

---

## Automatic Deployments

Vercel will automatically deploy on every push to `main` branch.

To deploy:
```bash
git add .
git commit -m "Update feature"
git push
```

---

## Custom Domain (Optional)

1. Buy domain (e.g., GoDaddy, Namecheap)
2. In Vercel: Settings > Domains
3. Add your domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (up to 48h, usually minutes)
6. Update `NEXT_PUBLIC_APP_URL` environment variable
7. Update Supabase redirect URLs

---

## Monitoring

- **Vercel Dashboard**: View logs, analytics, deployments
- **Supabase Dashboard**: View database, auth logs
- **Vercel Analytics** (optional): Add `@vercel/analytics`

---

## Troubleshooting

### Build Fails
- Check build logs in Vercel
- Test locally: `npm run build`
- Common issue: TypeScript errors (fix in IDE)

### Environment Variables Not Working
- Make sure they're in Vercel project settings
- Redeploy after adding variables
- Check variable names match exactly

### Authentication Issues
- Verify Supabase redirect URLs include Vercel domain
- Check CORS settings in Supabase
- Ensure `NEXT_PUBLIC_APP_URL` matches deployment URL

---

## Production Checklist

- [ ] All environment variables added to Vercel
- [ ] Supabase redirect URLs updated
- [ ] Test login works
- [ ] Test all main features
- [ ] Database migrated (ran both SQL files)
- [ ] Seed data loaded
- [ ] Created admin user
- [ ] Custom domain configured (optional)
- [ ] WhatsApp webhook configured (optional)
- [ ] Monitoring setup

---

## Costs

- **Vercel**: Free tier includes 100GB bandwidth, unlimited deployments
- **Supabase**: Free tier includes 500MB database, 50MB storage
- **WhatsApp API**: Pay per message (varies by country)
- **OpenAI API**: Pay per token used

---

## Security Notes

- Never commit `.env.local` to git (already in `.gitignore`)
- Rotate API keys if exposed
- Enable Supabase RLS policies (already configured)
- Enable 2FA on Vercel and Supabase accounts
- Monitor usage for unusual activity
