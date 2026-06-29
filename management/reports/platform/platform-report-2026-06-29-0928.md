# Platform Report — SPRINT-0013 Funnel Reliability & CI Smoke

**Date:** 2026-06-29 09:28  
**Sprint:** SPRINT-0013 (P1 — ADR-020)  
**Scope:** `npm run smoke` runtime checks + runbook + `/flights` comparison cross-links.

---

## Summary

Shipped automated smoke test that spawns `next start` on port 3010, asserts HTTP 200 on 8 money URLs, and exits 0/1. Added ADR-020 runbook and subtle `/confronta/*` links on the flights hub.

**Verification:** `npm run build` ✓ (73 pages) · `npm run smoke` 8/8 ✓ · `npm test` 8/8 ✓

---

## Deliverables

| Item | Path |
|------|------|
| Smoke script | `scripts/smoke.mjs` |
| npm script | `package.json` → `"smoke": "node scripts/smoke.mjs"` |
| Runbook | `management/runbooks/runtime-smoke.md` |
| P2 cross-links | `src/components/flights/flights-page-content.tsx` |

---

## Smoke output (`npm run smoke`)

| URL | Status | Why |
|-----|--------|-----|
| `/flights` | **200** | Hub — SPRINT-0005 regression |
| `/flights?from=milano` | **200** | Search funnel |
| `/voli/milano/krakow` | **200** | Money page sample |
| `/strumenti/budget-viaggio-polonia` | **200** | Calculator + email gate |
| `/trip-designer` | **200** | Planner + email gate |
| `/confronta/polonia-vs-croazia` | **200** | Comparison cluster |
| `/confronta/polonia-vs-praga` | **200** | Comparison cluster |
| `/chi-siamo` | **200** | Trust page |

**Result:** Smoke PASSED — 8/8 URLs returned 200

---

## Usage

```bash
npm run build && npm run smoke
```

Optional: `SMOKE_BASE_URL=http://127.0.0.1:3000 npm run smoke` to hit an already-running server.

---

## Constraints honored

- Local/founder tooling only — no GitHub Actions CI
- Default port 3010 avoids conflict with dev server on 3000
- No new pages or email capture
