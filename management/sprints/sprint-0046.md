# Sprint 0046 - Full URL Smoke Matrix

**Sprint Number:** 0046
**Status:** PLATFORM COMPLETE - team sign-off pending
**Start:** 2026-07-02
**End:** Open until all teams sign off

---

## Sprint Title

**Full Public URL Smoke - Every Crawlable URL Verified**

---

## Business Goal

Expand runtime smoke from 19 representative URLs to every public URL that should be crawlable or deploy-critical. Eliminate silent 404/500 on long-tail routes.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Add `scripts/smoke-full.mjs` | Crawl all sitemap public URLs plus robots/sitemap endpoints |
| 2 | Add `npm run smoke:full` | Exit 0 only when all URLs return 200 |
| 3 | Add `npm run check:trust:full` | Full trust gate includes full smoke |
| 4 | Fix stale route helper gaps | `getIndexablePaths()` matches current sitemap routes |

---

## QA deliverables

| # | Deliverable |
|---|-------------|
| 1 | Confirm `smoke:full` covers 78/78 public URLs |
| 2 | Regression on existing smoke 19/19 |

---

## Definition of done

- [x] `smoke:full` -> 78/78 public URLs (76 sitemap URLs + robots/sitemap); `next build` still generates 84 units
- [x] No new lint/test regressions
- [ ] Four team completion signals filed
