# Platform Report — SPRINT-0005 Flights Hub Recovery

**Date:** 2026-06-26 08:17  
**Sprint:** SPRINT-0005 (P0)  
**Scope:** Fix `/flights` HTTP 500, restore search funnel, Creative affiliate polish.

---

## Summary

Extracted `parseFlightsCityParam` to a server-safe module, fixing the Next.js 16 server/client boundary violation that crashed `/flights`. Removed dense Skyscanner CTAs from route card grid; polished route landing H1, hero alt text, and trip-designer icon.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Root cause

`app/flights/page.tsx` (Server Component) imported `parseFlightsCityParam` from `flights-page-content.tsx` (`"use client"`). Next.js 16 throws at runtime:

```
Attempted to call parseFlightsCityParam() from the server but it is on the client.
```

Build passed; production `next start` returned HTTP 500.

---

## Fix

| File | Change |
|------|--------|
| `src/lib/parse-flights-param.ts` (new) | `isItalianCityId()`, `parseFlightsCityParam()` — no `"use client"` |
| `src/app/flights/page.tsx` | Import from lib; `?? "milano"` fallback |
| `src/components/flights/flights-page-content.tsx` | Removed duplicated parse helpers |

---

## Creative polish

| File | Change |
|------|--------|
| `route-card.tsx` | Removed `<SkyscannerAffiliateLink>` from grid cards |
| `route-detail-drawer.tsx` | Unchanged — Skyscanner CTA retained |
| `route-landing-page.tsx` | H1 «Voli da {origine} a {destinazione}»; `getImageAlt()` on hero; Compass icon on trip CTA |
| `voli/.../page.tsx` | Metadata title matches da/a grammar |
| `route-landing-page.tsx` | Katowice → Cracovia guide explanation (P2) |

Affiliate CTAs remain on: route detail drawer, all 12 `/voli/*` pages.

---

## Runtime verification (`next start`)

Fresh production server on `localhost:3000` after `npm run build`:

| URL | Status |
|-----|--------|
| `/flights` | **200** |
| `/flights?from=milano` | **200** |
| `/flights?from=invalid` | **200** (falls back to Milano) |
| `/voli/milano/krakow` | **200** (regression) |

---

## Smoke test steps (production)

1. `npm run build && npm run start`
2. Open `/flights` — page loads, departure selector visible
3. Open `/flights?from=roma` — Roma routes shown
4. Click route card → drawer opens with Skyscanner CTA
5. Open `/voli/milano/krakow` — hero, Skyscanner CTA, no 500

---

## Remaining limitations

- 36 additional route pages deferred to SPRINT-0006
- `LIVE_FLIGHTS` still false — demo badges remain
- Affiliate/Brevo/GA4 env still founder-owned
