# Platform Report — SPRINT-0006 Route Scale

**Date:** 2026-06-26 11:07  
**Sprint:** SPRINT-0006 (P1)  
**Scope:** Expand `/voli/*` from 12 → 48 routes; Katowice guide CTA fix.

---

## Summary

`LAUNCH_ROUTES` now generates the full 8×6 Italian city × Polish destination matrix from `ITALIAN_CITIES` and `POLISH_DESTINATIONS`. All 48 route landing pages build as SSG; sitemap lists 48 `/voli/*` URLs. Katowice routes show «Guida a Cracovia (da KTW)» on the guide card.

**Verification:** `npm run build` ✓ (67 pages, 48 `/voli/*`) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Route expansion

| Metric | Before | After |
|--------|--------|-------|
| `/voli/*` SSG pages | 12 | **48** |
| Total static pages | 31 | **67** |
| Sitemap `/voli/*` URLs | 12 | **48** |

**File:** `src/content/launch-routes.ts` — `LAUNCH_ROUTES` derived via `ITALIAN_CITIES.flatMap × POLISH_DESTINATIONS`

`isLaunchRoute`, `getLaunchRoute`, `getRoutePagePath` unchanged in behavior; now cover all 48 combinations. Added `getGuideCardTitle()` for Katowice CTA label.

---

## 36 newly added origin × destination pairs

| Origin | New destinations |
|--------|------------------|
| Milano | Breslavia, Poznań |
| Roma | Breslavia, Poznań, Katowice |
| Napoli | Varsavia, Danzica, Breslavia, Poznań, Katowice |
| Bari | Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice |
| Catania | Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice |
| Bologna | Danzica, Breslavia, Poznań, Katowice |
| Venezia | Danzica, Breslavia, Poznań, Katowice |
| Palermo | Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice |

*(Original 12 launch routes retained as subset of the matrix.)*

---

## Katowice CTA fix

`route-landing-page.tsx` — guide card uses `getGuideCardTitle()`:
- Katowice routes: **«Guida a Cracovia (da KTW)»**
- Body disclosure paragraph unchanged (SPRINT-0005)

---

## Runtime verification (`next start`)

| URL | Status | Skyscanner in SSR |
|-----|--------|-------------------|
| `/flights` | **200** | n/a (drawer is client) |
| `/flights?from=milano` | **200** | n/a |
| `/voli/bari/warsaw` | **200** | ✓ |
| `/voli/palermo/gdansk` | **200** | ✓ |
| `/voli/milano/wroclaw` | **200** | ✓ |
| `/voli/milano/katowice` | **200** | ✓ + KTW guide CTA |

Sitemap: **48** `/voli/` entries confirmed.

---

## Pattern compliance (no regressions)

- H1: «Voli da {origine} a {destinazione}» (template unchanged)
- Hero: `getImageAlt(route.imageKey, route.destinationName)`
- Skyscanner on route pages + drawer only — **not** on homepage route card grid
- `PRICE_DISCLAIMER` on all route pages

---

## Remaining limitations

- `LIVE_FLIGHTS` still false — demo badges on all route pages
- Affiliate/Brevo/GA4 env founder-owned
- Content is template-driven; seasonal/route×month pages out of scope
