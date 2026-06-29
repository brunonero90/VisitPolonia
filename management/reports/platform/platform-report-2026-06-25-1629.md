# Platform Report — SPRINT-0002 Trust & Honesty Foundation

**Date:** 2026-06-25 16:29  
**Sprint:** SPRINT-0002 (P0)  
**Scope:** Legal pages, honest trust UI, mock-feature disclaimers, GA4 wiring, newsletter API — no new features, no redesign.

---

## Summary

Removed deceptive trust signals, shipped four Italian legal pages, rebranded AI Planner → **Pianifica il viaggio**, added **Modalità demo** badges when feature flags are false, wired GA4 behind cookie consent, and moved newsletter subscribe to an API route with honest success copy.

**Verification:** `npm run build` ✓ (19 routes) · `npm test` 8/8 ✓

---

## Phase A — Legal

| Route | Status |
|-------|--------|
| `/privacy` | ✓ 200 |
| `/terms` | ✓ 200 |
| `/cookies` | ✓ 200 |
| `/gdpr` | ✓ 200 |

- Shared layout: `src/components/legal/legal-page-layout.tsx`
- Footer and cookie banner links resolve (privacy + cookies added to banner)

---

## Phase B — Structured data & trust UI

| Change | File |
|--------|------|
| Removed `aggregateRating` from Organization JSON-LD | `src/config/seo.ts` |
| Removed `SearchAction` from Website JSON-LD | `src/config/seo.ts` |
| Trust badge: no fake 4.9/12k — editorial honesty message | `src/components/trust/trust-badge.tsx` |
| Removed FeaturedIn from homepage | `src/app/page.tsx` |
| Testimonials → "Esempi di viaggio" + disclaimer + initials avatars | `src/content/testimonials.ts`, `src/components/sections/testimonials.tsx` |

---

## Phase C — Honest flows

| Change | File |
|--------|------|
| Search wires to `/flights?from={cityId}` + analytics | `src/components/sections/search.tsx` |
| Honest how-it-works copy (no real-time booking claims) | `src/components/sections/how-it-works.tsx` |
| Honest features list (only available tools) | `src/components/sections/features.tsx` |
| Trip planner: demo badge, disclaimer, Cerca voli → `/flights`, removed Salva stub | `src/components/trip-designer/*` |
| Flights: demo badge when `!LIVE_FLIGHTS`, PRICE_DISCLAIMER kept | `src/components/flights/*` |
| Nav/footer/meta: "Pianifica il viaggio" | `navbar.tsx`, `navigation.ts`, `footer.tsx`, teasers, destination links |

---

## Phase D — Platform infrastructure

| Change | File |
|--------|------|
| GA4 provider + consent-gated init | `src/lib/analytics/ga4-provider.ts`, `src/components/analytics/analytics-provider.tsx` |
| `affiliate_click` event type (names only) | `src/lib/analytics/index.ts` |
| Newsletter POST API | `src/app/api/newsletter/route.ts` |
| Client uses `fetch('/api/newsletter')` + honest success copy | `src/components/sections/newsletter.tsx` |
| `LIVE_NEWSLETTER` flag + demo badges via `isFeatureEnabled()` | `src/config/features.ts` |
| OG image → valid Unsplash URL (Kraków hero) | `src/config/site.ts` |
| Legal routes in sitemap | `src/app/sitemap.ts` |
| Cookie consent dispatches `vp-cookie-consent` event | `src/components/cookie/cookie-consent.tsx` |

---

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Production analytics | GA4 measurement ID (e.g. `G-XXXXXXXX`) |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL (defaults to `https://visitpolonia.it`) |

Without `NEXT_PUBLIC_GA_MEASUREMENT_ID`, analytics remains console-only in dev and no-op in production (by design).

---

## Remaining risks

1. **Legal copy** — Italian GDPR templates; formal legal review recommended before paid marketing.
2. **Newsletter backend** — API uses `MockNewsletterService` in-memory; Brevo integration deferred to later sprint.
3. **Footer language switcher** — PL/EN still non-functional (pre-existing; out of scope).
4. **OG image** — Points to Unsplash CDN, not `public/og-image.jpg` (valid URL alternative per sprint spec).
5. **Homepage stats counters** — `SITE_STATS` still shows indicative editorial metrics with disclaimer in `stats-counters.tsx`; not verified live data.
6. **Affiliate clicks** — Event type defined; no outbound affiliate links wired yet.

---

## Files changed (primary)

`src/app/privacy/page.tsx`, `terms/page.tsx`, `cookies/page.tsx`, `gdpr/page.tsx`, `api/newsletter/route.ts`, `layout.tsx`, `page.tsx`, `sitemap.ts`, `trip-designer/page.tsx`, `config/seo.ts`, `config/site.ts`, `config/features.ts`, `config/navigation.ts`, `content/testimonials.ts`, `content/trust.ts`, `content/legal.ts`, `components/legal/*`, `components/analytics/*`, `components/trust/trust-badge.tsx`, `components/ui/demo-badge.tsx`, `components/sections/*`, `components/trip-designer/*`, `components/flights/*`, `components/layout/*`, `components/cookie/cookie-consent.tsx`, `lib/analytics/*`
