# Sprint 0084 - Destination Trust Crawl Assertions

**Sprint Number:** 0084
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 09:53

---

## Sprint Title

**Destination Trust Crawl Assertions**

---

## Business Goal

Make destination guide trust and planning paths harder to regress by adding crawl-level assertions for key guide pages.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit destination crawl assertions | Highest-impact missing assertion selected |
| 2 | Add or improve focused regression coverage | Destination trust or CTA behavior becomes machine-checkable |
| 3 | Preserve guide content and route links | No SEO, link, or conversion regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Destination trust crawl assertion landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added destination trust assertions to the full smoke crawl.
- Required destination pages to expose planning, flight search, and route guide CTA targets.
- Added forbidden direct-booking claim checks for destination pages.
- Added `tests/trust/destination-trust-assertions.test.ts` with focused coverage.

## Verification

- `npm run test -- tests/trust/destination-trust-assertions.test.ts` - passed, 1 file / 5 tests
- `npm run lint` - passed
- `npm run test` - passed, 29 files / 100 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions
