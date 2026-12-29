# ElderCare RO - Verified Home Care Marketplace for Romania

**Problem:** Romania has one of the fastest aging populations in Europe. Home care coverage is extremely low (only ~0.23% of elderly receive state-funded home care). Massive emigration means many families live abroad while parents remain in Romania. Existing platforms focus on residential homes; reliable, transparent home care with remote monitoring is undersupplied, especially outside Bucharest.

**Solution:** Simple platform connecting verified local caregivers with families (local or diaspora). Families get scheduled visits, photo reports, and status updates. Caregivers get steady work.

**Why profitable:** High willingness to pay from diaspora (they already send remittances). Low competition on quality/transparency. Take rate 15-20% on bookings or subscription for caregivers.

## Market Notes (2026)
- Severe shortage of formal home care services, especially rural and secondary cities.
- Private rates ~85-150 RON/hour.
- Strong demand from families in Italy, Spain, Germany, UK.

## Architecture (KISS)
- Next.js 14 App Router + TypeScript
- SQLite (via Prisma) for zero-config local / easy Postgres later
- Tailwind CSS
- Simple auth with NextAuth (email magic link ready)
- Deployable on Vercel in minutes

## Features (MVP)
- Caregiver profiles (skills, rate, availability, verification status)
- Family request form + booking
- Visit reports with notes/photos
- Admin view of bookings

## Quick Start
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Action Plan to Launch & Profit
1. **Week 1-2: Validate** — Talk to 20 diaspora families (Facebook groups "Români în Italia" etc.) and 10 caregivers. Confirm pricing and pain points.
2. **Week 3-4: Supply** — Onboard 15-20 caregivers in one city (start Cluj or Bucharest). Verify ID + basic training certificate.
3. **Week 5: Soft launch** — Free for first 10 families. Collect feedback and reviews.
4. **Month 2: Monetize** — 15% platform fee or 99 RON/month caregiver subscription for priority listing.
5. **Month 3: Expand** — Second city + simple referral program. Add recurring bookings.
6. **Legal** — Register SRL, check social services accreditation if scaling (many operate as marketplace first).

## Profit Math (simple)
- 50 active families × 8 hours/week × 120 RON/hour × 15% = ~7,200 RON/week (~1,500 EUR)
- Scale by adding cities and recurring care.

Keep it simple. Solve the real problem of trust and remote visibility.
