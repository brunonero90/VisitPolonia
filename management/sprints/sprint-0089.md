# Sprint 0089 - Route Drawer Partner Handoff Polish

**Sprint Number:** 0089
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 14:41

---

## Sprint Title

**Route Drawer Partner Handoff Polish**

---

## Business Goal

Make the route detail drawer's partner handoff and trip planner actions unmistakable before users leave `/flights`.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit route drawer partner handoff | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | External partner and planner actions become clearer or harder to regress |
| 3 | Preserve affiliate, planner, and route links | No link, SEO, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Route drawer partner handoff polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `src/lib/route-drawer-handoff.ts` for route drawer partner/planner handoff copy.
- Added a visible "Prima di scegliere" note in the route drawer footer.
- Clarified that Skyscanner is external and owns price, availability, baggage, and purchase.
- Clarified the internal planner CTA as an editorial itinerary, not direct booking.
- Added `tests/components/route-drawer-handoff.test.ts`.

## Verification

- `npm run test -- tests/components/route-drawer-handoff.test.ts` - passed, 1 file / 2 tests
- `npm run lint` - passed
- `npm run test` - passed, 32 files / 114 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions
