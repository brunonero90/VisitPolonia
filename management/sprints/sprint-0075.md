# Sprint 0075 - Checkout-free Trust Polish

**Sprint Number:** 0075
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 15:08

---

## Sprint Title

**Checkout-free Trust Polish**

---

## Business Goal

Make VisitPolonia feel trustworthy as a planning and referral product without implying checkout, guaranteed prices, or exclusive offers.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit trust copy around tools, routes, and email capture | Highest-impact trust ambiguity selected |
| 2 | Improve non-checkout, privacy, or price-disclaimer clarity | Visitor expectations are clearer before click/submit |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Checkout-free trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Added `src/lib/affiliate-trust.ts` for external partner disclosures, route-specific affiliate labels, and stable disclosure ids.
- Added `tests/components/affiliate-trust.test.ts` with focused coverage against checkout/guarantee wording.
- Improved Skyscanner affiliate CTAs with route-specific `aria-label`, `aria-describedby`, sponsored/external context, hidden decorative icon, and clearer no-ticket-sale disclosure.
- Refreshed the fallback affiliate disclaimer copy in `src/config/affiliates.ts`.
- Adjusted route metadata copy from "prenotare" to "confrontare" so route pages do not imply VisitPolonia handles booking.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 23 files / 75 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
