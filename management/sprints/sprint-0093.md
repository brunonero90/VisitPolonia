# Sprint 0093 - Legal Pages Trust Polish

**Sprint Number:** 0093
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 15:19

---

## Sprint Title

**Legal Pages Trust Polish**

---

## Business Goal

Make privacy, terms, cookies, and GDPR pages reinforce the same editorial, affiliate, analytics, and no-direct-booking promise used across the product surface.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit legal page trust cues | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Legal trust language becomes clearer or harder to regress |
| 3 | Preserve legal navigation and SEO | No link, SEO, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Legal page trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added shared legal trust copy for editorial scope, estimates, no direct booking, no payments, and no guaranteed prices.
- Added shared privacy-scope copy for newsletter, email, analytics, cookie, and GDPR handling.
- Added a visible transparency notice to every legal page via `LegalPageLayout`.
- Added accessible legal cross-link labels and regression coverage in `tests/components/legal-trust.test.ts`.

## Verification

- `npm run test -- tests/components/legal-trust.test.ts` - passed, 1 file / 3 tests
- `npm run lint` - passed
- `npm run test` - passed, 34 files / 124 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
