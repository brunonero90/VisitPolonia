# Platform Report - SPRINT-0046 Full URL Smoke Matrix

**Date:** 2026-07-02 13:34
**Sprint:** SPRINT-0046
**Scope:** Full public URL runtime smoke gate

---

## Summary

Added a full smoke gate for public/crawlable URLs and corrected the shared indexable route helper so it matches the current sitemap. The new gate checks every sitemap URL plus `robots.txt` and `sitemap.xml`.

Important accounting note: `next build` reports **84 generated units**, including internal/error/API/static routes. The public smoke matrix contains **78 GET URLs**: 76 sitemap/indexable pages plus robots and sitemap endpoints.

---

## Deliverables

| Item | Status |
|------|--------|
| `scripts/smoke-full.mjs` | Done |
| `npm run smoke:full` | Done |
| `npm run check:trust:full` | Done |
| Stale `getIndexablePaths()` gaps | Fixed: Vienna comparison + 3 blog routes |

---

## Gate results

| Gate | Result |
|------|--------|
| `npm run build` | PASS - Next generated 84/84 |
| `npm run lint` | PASS - 0 errors |
| `npm test` | PASS - 8/8 |
| `npm run smoke:full` | PASS - 78/78 public URLs |
| `npm run check:trust:full` | PASS - links 0 broken, routes 48/48, affiliates 48/48, smoke 78/78 |

---

## Next queued

SPRINT-0047 - API Route Tests & Service Coverage.
