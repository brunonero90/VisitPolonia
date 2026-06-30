# Platform Report — SPRINT-0045 API Resilience & Error Surfaces

**Date:** 2026-06-29 18:13  
**Sprint:** SPRINT-0045 (P0 fix-only)  
**Scope:** API hardening + route error boundaries

---

## Summary

Hardened all three email API routes with shared helpers (`api-route.ts`). Malformed JSON and validation failures return **400** with Italian messages; unexpected errors return **500** without stack traces. Added branded `error.tsx` on money pages plus `global-error.tsx`.

---

## Deliverables

| Item | Status |
|------|--------|
| `/api/newsletter`, `/api/budget-email`, `/api/trip-email` | ✅ Consistent `{ ok }` / `{ error }` JSON |
| Malformed JSON handling | ✅ 400 — *Il corpo della richiesta non è JSON valido.* |
| Route `error.tsx` — flights, trip-designer, destinations | ✅ |
| Root `error.tsx` + `global-error.tsx` | ✅ Shared `RouteErrorFallback` component |

---

## Gate results

| Gate | Result |
|------|--------|
| `npm run build` | ✅ **84 pages** |
| `npm test` | ✅ **8/8** |
| `npm run check:lint` | ✅ **0 errors, 0 warnings** |
| `check:trust` | ✅ smoke **19/19** |

---

## QA / Creative / Growth

Recommended spot-checks: POST malformed JSON to each API (expect 400), invalid email (expect 400), force route error in dev on `/flights`, `/trip-designer`, `/destinations/krakow`.

**Next queued:** SPRINT-0046 — Full URL smoke.
