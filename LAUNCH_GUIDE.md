# FlowCopy AI — Launch Guide

## What You've Built

A complete micro-SaaS: AI-powered marketing copy generator  
**Revenue model:** Freemium ($0 / $19 per month)  
**Monetization:** Stripe subscriptions  
**Tech:** Next.js 16, SQLite, Claude AI via OpenRouter

---

## Step 1: Setup (30 min)

### 1a. OpenRouter API Key
You already have this configured. Add it to `.env.local`:
```
OPENROUTER_API_KEY=sk-or-v1-...your-key...
```

### 1b. Stripe Account
1. Sign up at https://stripe.com (free)
2. Go to Dashboard → Products → Create product
   - Name: "FlowCopy Pro"
   - Price: $19/month (recurring)
3. Copy the Price ID (starts with `price_...`)
4. Get your Secret Key from Developers → API Keys
5. Add to `.env.local`:
```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_PRO_PRICE_ID=price_...
```

### 1c. Auth Secret
Generate a random secret:
```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Add to `.env.local`:
```
AUTH_SECRET=your-generated-secret
```

---

## Step 2: Run Locally

```bash
# Initialize database
npm run setup

# Start dev server
npm run dev
```

Visit http://localhost:3000 — you should see the landing page.

---

## Step 3: Deploy to Vercel (free, 20 min)

Vercel Note: better-sqlite3 doesn't work on Vercel serverless. Use either:
- **Option A (Recommended):** Neon PostgreSQL (free tier) — swap `better-sqlite3` for `@prisma/adapter-neon`
- **Option B:** Railway.app — runs Node.js servers, SQLite works fine

### Deploy to Railway (easiest)
1. Push to GitHub: `git add . && git commit -m "init" && git push`
2. Go to railway.app → New Project → Deploy from GitHub
3. Add environment variables from `.env.local`
4. Railway auto-deploys — you get a URL like `yourapp.railway.app`

### Set up Stripe Webhook
1. Stripe Dashboard → Webhooks → Add endpoint
2. URL: `https://yourapp.railway.app/api/stripe/webhook`
3. Events to listen: `checkout.session.completed`, `customer.subscription.deleted`
4. Copy webhook secret → add as `STRIPE_WEBHOOK_SECRET` in Railway

---

## Step 4: Get First Paying Customers (Day 1)

### Post on Reddit (free, highest ROI):
- r/SaaS, r/Entrepreneur, r/smallbusiness
- Title: "I built an AI copy generator so I'd stop paying $200/hr for copywriters — free to try"
- Be genuine, show the product, link it

### Post on Product Hunt:
- Launch on Tuesday-Thursday for best visibility
- Prepare: 5 screenshots, tagline, 100-word description

### Twitter/X post:
```
Built a thing: FlowCopy AI

You describe your product → Claude writes your:
• Landing page copy
• Cold email sequences  
• Ad copy (Google + Meta)
• Social posts (4 platforms)
• Product descriptions

Takes 30 seconds. 5 free generations.

[link]
```

### IndieHackers.com:
- Post in "Show IH" — very receptive audience for SaaS launches
- They love bootstrapped micro-SaaS

---

## Revenue Projections

| Users | Conversion | MRR |
|-------|-----------|-----|
| 100 sign-ups | 5% → 5 Pro | $95/mo |
| 500 sign-ups | 5% → 25 Pro | $475/mo |
| 1,000 sign-ups | 5% → 50 Pro | $950/mo |
| 2,000 sign-ups | 8% → 160 Pro | $3,040/mo |

**Cost:** OpenRouter ~$0.003/generation × 1000 gens/month = $3/month  
**Margin at $950 MRR:** ~99.7%

---

## Next Features to Build (by demand)

1. **History page** — users love seeing past generations
2. **Templates** — one-click fill for common use cases  
3. **Bulk generation** — power users want 10 at once
4. **Team accounts** — $49/mo for 5 seats
5. **API access** — developers will pay for this

---

## Files You Should Customize

- `src/app/page.tsx` — Landing page (change copy, add real screenshots)
- `src/lib/ai.ts` — AI prompts (tweak for better outputs)
- `.env.local` — All secrets
- `LAUNCH_GUIDE.md` — This file
