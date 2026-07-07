# Sprint 0091 - Blog CTA Trust Polish

**Sprint Number:** 0091
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 15:08

---

## Sprint Title

**Blog CTA Trust Polish**

---

## Business Goal

Make blog article CTAs clarify when users are moving to route guides, budget estimates, or planning tools, without implying direct booking or guaranteed prices.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit blog CTA trust cues | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Blog next actions become clearer or harder to regress |
| 3 | Preserve blog links and SEO | No link, SEO, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Blog CTA trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added shared blog CTA trust helpers for related links, budget CTA labels, and editorial estimate disclosure.
- Added visible trust notes to the seven article planning CTA sections.
- Clarified related article CTAs for route handoff, budget estimates, comparison pages, and trip-designer planning.
- Expanded blog semantic coverage in `tests/components/blog-semantics.test.ts`.

## Verification

- `npm run test -- tests/components/blog-semantics.test.ts` - passed, 1 file / 3 tests
- `npm run lint` - passed
- `npm run test` - passed, 32 files / 117 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
