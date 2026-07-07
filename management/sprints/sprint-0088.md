# Sprint 0088 - Comparison CTA Trust Polish

**Sprint Number:** 0088
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 14:29

---

## Sprint Title

**Comparison CTA Trust Polish**

---

## Business Goal

Make comparison page CTAs explain that VisitPolonia gives editorial guidance and estimated route context, not direct booking or guaranteed prices.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit comparison CTA trust cues | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Comparison next actions become clearer or harder to regress |
| 3 | Preserve comparison links and SEO | No link, SEO, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Comparison CTA trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `COMPARISON_CTA_TRUST_NOTE` and `getComparisonCtaTrustDescription` in `src/lib/comparison-semantics.ts`.
- Added visible trust copy on the comparison hub budget CTA.
- Added visible trust copy and richer budget CTA labels across all comparison article planning sections.
- Kept comparison links, route links, budget links, FAQ schema, and metadata intact.
- Expanded `tests/components/comparison-semantics.test.ts`.

## Verification

- `npm run test -- tests/components/comparison-semantics.test.ts` - passed, 1 file / 3 tests
- `npm run lint` - passed
- `npm run test` - passed, 31 files / 112 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions
