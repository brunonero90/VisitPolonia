# Founder Activation Runbook (SPRINT-0025)

**Purpose:** Single checklist to flip revenue switches — GA4, Brevo, Skyscanner, monitoring, legal — before paid traffic.

**G2 Revenue gate:** Product is built (80 URLs, trust gates, SEO schema). Revenue stays €0 until env is live.

---

## 0. Env readiness

```bash
npm run check:founder-env
```

| Variable | Role |
|----------|------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 page views + conversion events |
| `BREVO_API_KEY` | Server-side contact API |
| `BREVO_LIST_ID` | Brevo list for all captures |
| `SKYSCANNER_AFFILIATE_ID` | Affiliate param on outbound flight links (`NEXT_PUBLIC_SKYSCANNER_AFFILIATE_ID` also accepted) |

Optional (flip only after Brevo tested):

| Variable | Role |
|----------|------|
| `NEXT_PUBLIC_LIVE_NEWSLETTER=true` | Hides demo badge; live email UX |

Set vars in hosting dashboard (production) and/or `.env.local` (local testing). **Never commit secrets.**

The checker prints variable names only — never values.

---

## 1. GA4 — analytics

1. Create a GA4 property for `visitpolonia.it`
2. Copy Measurement ID → `NEXT_PUBLIC_GA_MEASUREMENT_ID` (format `G-XXXXXXXX`)
3. Deploy or restart with env set
4. **Verify:** Accept cookies on site → GA4 DebugView shows `page_view`
5. **Verify events:** Click a Skyscanner affiliate CTA → `affiliate_click` in DebugView
6. Mark `affiliate_click` as a conversion in GA4 (recommended)

---

## 2. Brevo — email capture

1. Create Brevo account + API key → `BREVO_API_KEY`
2. Create list for VisitPolonia subscribers → `BREVO_LIST_ID`
3. **Test locally** (with `.env.local`):
   - Budget calculator → submit email on `/strumenti/budget-viaggio-polonia`
   - Trip designer → submit itinerary email on `/trip-designer`
   - Homepage newsletter → `/api/newsletter`
4. Confirm contacts appear in Brevo with correct attributes (`SOURCE`, budget/trip fields)
5. **Welcome automations** (founder configures in Brevo):
   - Segment: budget calculator (`SOURCE=budget-calculator`) → send riepilogo stima
   - Segment: trip designer (`SOURCE=trip-designer`) → send itinerary summary
   - Segment: homepage newsletter → welcome / waitlist copy (honest — no fake weekly deals)
6. Only after automations verified: set `NEXT_PUBLIC_LIVE_NEWSLETTER=true`

---

## 3. Skyscanner — affiliate revenue

1. Obtain affiliate ID from Skyscanner partner program → `SKYSCANNER_AFFILIATE_ID`
2. Deploy with env set
3. **Manual click test:** Open `/voli/palermo/krakow` → click affiliate CTA
4. Confirm outbound URL includes affiliate param and **Palermo** origin (not Palma de Mallorca — see DEF-001 fix in `skyscanner.ts`)
5. Repeat spot-check on `/voli/milano/krakow` for regression

Automated affiliate mapping: `npm run check:affiliates` (part of `check:trust`).

---

## 4. UptimeRobot — production monitoring

Create HTTP(s) monitors (from `runtime-smoke.md`):

1. `https://visitpolonia.it/flights`
2. `https://visitpolonia.it/flights?from=milano`
3. `https://visitpolonia.it/voli/milano/krakow`
4. `https://visitpolonia.it/strumenti/budget-viaggio-polonia`
5. `https://visitpolonia.it/trip-designer`

Alert on non-200. Interval: 5 min for `/flights`; 15 min for others.

---

## 5. Legal — before paid ads

- [ ] Privacy policy (`/privacy`) reviewed by qualified counsel
- [ ] Terms (`/terms`) reviewed
- [ ] Cookie policy + GDPR page aligned with GA4 + Brevo data processing
- [ ] Affiliate disclaimer visible on flight CTAs (already in product)
- [ ] No paid acquisition until legal sign-off

---

## 6. Pre-deploy (release candidate)

```bash
npm run build
npm test
npm run check:trust
npm run check:founder-env
```

All must pass before promoting to production.

`check:trust` runs: link crawl, 48 route pages, affiliate spot-check, smoke **15/15**.

See also: `management/runbooks/runtime-smoke.md`, `management/runbooks/excellence-audit.md`.

---

## 7. Production verification

After deploy:

```bash
SMOKE_BASE_URL=https://visitpolonia.it npm run smoke
```

Optional full trust against live (if scripts support `TRUST_BASE_URL` / `SMOKE_BASE_URL`):

```bash
SMOKE_BASE_URL=https://visitpolonia.it npm run check:trust
```

**Post-deploy checklist:**

- [ ] `check:founder-env` passes in production env (hosting dashboard vars set)
- [ ] GA4 receiving live traffic
- [ ] Brevo test subscribe on production (then delete test contact)
- [ ] Skyscanner affiliate click from production URL
- [ ] UptimeRobot monitors green
- [ ] Google Search Console — submit sitemap, Rich Results Test on blog + comparison URLs

---

## 8. GSC & distribution (founder)

1. Verify sitemap indexed (`/sitemap.xml` — 80 URLs)
2. Rich Results Test: one blog post (Article), one comparison (FAQPage)
3. Request indexing for `/blog` pillar + top 3 money routes
4. Pinterest / organic — only after steps 1–7 green

---

## Quick reference

| Command | When |
|---------|------|
| `npm run check:founder-env` | Before every deploy; after changing hosting env |
| `npm run check:trust` | Pre-deploy gate |
| `npm run smoke` | Runtime funnel check (15 URLs) |
| `SMOKE_BASE_URL=https://visitpolonia.it npm run smoke` | Post-deploy |

---

*Founder test: Can you see exactly which switch is still off? → `npm run check:founder-env`*
