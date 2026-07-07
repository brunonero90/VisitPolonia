# Sprint 0081 - Trust Disclosure Consistency Sweep

**Sprint Number:** 0081
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 09:38

---

## Sprint Title

**Trust Disclosure Consistency Sweep**

---

## Business Goal

Make affiliate, booking, and email trust cues consistent across high-intent surfaces so users understand what Visit Polonia does and does not sell.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit trust disclosure consistency | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Disclosure is clearer or harder to regress |
| 3 | Preserve conversion path and SEO links | No extra friction on CTA paths |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Trust disclosure consistency polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `getAffiliateCompactDisclosure` so short affiliate notes share the same trust promise as full disclosures.
- Replaced the hardcoded mobile route hero affiliate note with the shared compact disclosure.
- Expanded affiliate trust tests to assert non-sale, external partner, and no-price-increase language.

## Verification

- `npm run test -- tests/components/affiliate-trust.test.ts` - passed, 1 file / 4 tests
- `npm run lint` - passed
- `npm run test` - passed, 27 files / 90 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route trust assertions
