# Platform Report — SPRINT-0004 Growth Infrastructure

**Date:** 2026-06-25 17:08  
**Sprint:** SPRINT-0004 (P0)  
**Scope:** 12 route landing pages, Skyscanner affiliates, Brevo newsletter, growth honesty copy, internal linking.

---

## Summary

Shipped first revenue rails: 12 static `/voli/{origin}/{destination}` pages, Skyscanner affiliate CTAs with GA4 `affiliate_click` events, Brevo-ready newsletter service, and honesty copy on growth surfaces.

**Verification:** `npm run build` ✓ (31 routes) · `npm test` 8/8 ✓

---

## Phase A — Route page system

| Route | URL |
|-------|-----|
| Milano → Cracovia | `/voli/milano/krakow` |
| Milano → Varsavia | `/voli/milano/warsaw` |
| Milano → Danzica | `/voli/milano/gdansk` |
| Milano → Katowice | `/voli/milano/katowice` |
| Roma → Cracovia | `/voli/roma/krakow` |
| Roma → Varsavia | `/voli/roma/warsaw` |
| Roma → Danzica | `/voli/roma/gdansk` |
| Bologna → Cracovia | `/voli/bologna/krakow` |
| Bologna → Varsavia | `/voli/bologna/warsaw` |
| Venezia → Cracovia | `/voli/venezia/krakow` |
| Venezia → Varsavia | `/voli/venezia/warsaw` |
| Napoli → Cracovia | `/voli/napoli/krakow` |

**Files:** `src/app/voli/[origin]/[destination]/page.tsx`, `src/components/flights/route-landing-page.tsx`, `src/content/launch-routes.ts`

Each page: Italian H1/metadata, price band, airlines, `PRICE_DISCLAIMER`, demo badge when `!LIVE_FLIGHTS`, Skyscanner CTA, destination guide link, trip designer link.

---

## Phase B — Affiliate monetization

| File | Purpose |
|------|---------|
| `src/lib/affiliates/skyscanner.ts` | `buildSkyscannerDeepLink()` |
| `src/config/affiliates.ts` | Disclaimer + affiliate ID config |
| `src/components/flights/skyscanner-affiliate-link.tsx` | CTA + `trackAffiliateClick` |

**Wired on:** `/flights` route cards + detail drawer, all 12 route pages.

**Disclaimer:** *"Link affiliato — prezzo invariato per te"*

---

## Phase C — Newsletter (Brevo)

| File | Change |
|------|--------|
| `src/server/services/brevo-newsletter.service.ts` | Brevo API integration |
| `src/server/services/index.ts` | Auto-select Brevo when env configured |
| `src/config/features.ts` | `LIVE_NEWSLETTER` via `NEXT_PUBLIC_LIVE_NEWSLETTER` |
| `src/components/sections/newsletter.tsx` | Live headline + inbox success copy |

API route unchanged (`POST /api/newsletter`) — now uses Brevo when keys present.

---

## Phase D — Growth honesty copy

| File | Fix |
|------|-----|
| `search-bridge.tsx` | No hotel / "in pochi secondi" overclaim |
| `flight-intelligence-section.tsx` | Eyebrow → «Rotte dall'Italia» |
| `trip-designer-teaser.tsx` | aria-label without AI |
| `destination-guides.ts` (Warsaw) | Żurek added to food list |
| `destination-guides.ts` (Wrocław) | lampi → lampade |
| `trust.ts` | «Pianificatore + expertise locale» |
| `config/seo.ts` | JSON-LD `@type: Organization` |

---

## Phase E — Internal linking

- Route cards link to `/voli/...` when launch route exists
- `destination-flight-routes.tsx` → route pages where available
- `sitemap.ts` includes all 12 `/voli/*` URLs

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 analytics |
| `BREVO_API_KEY` | Brevo contacts API (server) |
| `BREVO_LIST_ID` | Brevo list ID (server) |
| `NEXT_PUBLIC_LIVE_NEWSLETTER` | Set `true` to hide demo badge + live UX |
| `SKYSCANNER_AFFILIATE_ID` or `NEXT_PUBLIC_SKYSCANNER_AFFILIATE_ID` | Optional affiliate param |

Without Brevo keys, newsletter falls back to mock service. Without `NEXT_PUBLIC_LIVE_NEWSLETTER=true`, demo badge remains visible even if Brevo is configured server-side.

---

## Remaining limitations

1. **Skyscanner affiliate approval** — deep links work; `associateId` only appended when env set
2. **36 routes deferred** — SPRINT-0005 backlog
3. **Katowice guide** — links to Kraków destination guide (no dedicated page)
4. **No live flight API** — all prices remain editorial estimates
5. **Route card density** — Skyscanner CTA on every homepage flight card may feel heavy (acceptable for revenue sprint)

---

## Indexable URL count

~13 → **31** static/dynamic routes (12 new `/voli/*` pages)
