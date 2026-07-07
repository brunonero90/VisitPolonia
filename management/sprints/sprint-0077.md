# Sprint 0077 - Trust Crawl Assertions

**Sprint Number:** 0077
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 15:23

---

## Sprint Title

**Trust Crawl Assertions**

---

## Business Goal

Turn the growing trust checklist into automated crawl assertions so future route and referral changes keep the same quality bar.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit existing trust crawl coverage | Highest-impact missing assertion selected |
| 2 | Add or improve crawl/assertion coverage | Trust issue becomes machine-checkable |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Trust crawl assertion landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Added route trust assertion helpers to `scripts/lib/trust-utils.mjs`.
- Updated `scripts/smoke-full.mjs` so full smoke still checks 200s, and now also checks every `/voli/...` page for required trust copy.
- Route crawl now requires "Prezzo stimato", no-direct-booking copy, affiliate disclosure, no-ticket-sale copy, and editorial estimate guidance.
- Route crawl now blocks direct checkout/payment/booking claims tied to VisitPolonia plus guaranteed price/exclusive-offer wording.
- Added `tests/trust/route-trust-assertions.test.ts` with focused coverage for required text, forbidden claims, and non-route exclusions.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 25 files / 82 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route trust assertions
