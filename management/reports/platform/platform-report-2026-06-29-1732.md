# Platform Report — SPRINT-0044 Lint Zero & Build Reliability

**Date:** 2026-06-29 17:32  
**Sprint:** SPRINT-0044 (P0 fix-only)  
**Scope:** ESLint zero, prebuild cache clean, deploy gate lint script

---

## Summary

Cleared all 5 `react-hooks/set-state-in-effect` errors and 4 unused-var warnings. Added `prebuild` (`.next` cache wipe) and `check:lint` npm script. Full gate suite green — **84 pages**, smoke **19/19**, lint **exit 0**.

---

## Fixes

| Defect | File | Pattern |
|--------|------|---------|
| DEF-LINT-001 | `cookie-consent.tsx` | `useSyncExternalStore` for localStorage consent |
| DEF-LINT-002 | `flights-page-content.tsx` | Derive `selectedCity` from props + `key` on parent |
| DEF-LINT-003 | `hero.tsx` | `useSyncExternalStore` + cached `pickHeroIndex()` |
| DEF-LINT-004 | `trip-form.tsx` | Lazy `useState` init + `key` on parent |
| DEF-LINT-005 | `seasonal-homepage.tsx` | Direct `getCurrentSeason().id` (no effect) |
| DEF-LINT-006 | blog page, `use-parallax.ts`, `image.service.ts` | Removed unused params/imports |
| DEF-BLD-001 | `scripts/clean-next.mjs` + `prebuild` | Removes stale `.next` before `next build` |

---

## Gate results

| Gate | Result |
|------|--------|
| `npm run build` | ✅ **84 pages** (prebuild cleaned cache) |
| `npm test` | ✅ **8/8** |
| `npm run check:lint` | ✅ **0 errors, 0 warnings** |
| `check:links` | ✅ 72 crawled, **0 broken** |
| `check:routes` | ✅ **48/48** |
| `check:affiliates` | ✅ **48/48** |
| `npm run smoke` | ✅ **19/19** |

**Deploy gate:** `npm run build && npm test && npm run check:lint && npm run check:trust`

---

## QA / Creative / Growth

Spot-check recommended: cookie banner consent flow, flights `?from=` city switch, hero rotation headline, trip-designer `?prompt=` prefill. No copy or route changes.

---

## Next

SPRINT-0044 awaits team completion signals. Queued P0: BL-149–151 (SPRINT-0045+).
