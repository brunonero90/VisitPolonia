# Sprint 0076 - Route Confidence Polish

**Sprint Number:** 0076
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 15:17

---

## Sprint Title

**Route Confidence Polish**

---

## Business Goal

Make route pages and flight discovery feel more confident, scannable, and internally consistent before a visitor opens an external partner.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit route page/card confidence signals | Highest-impact route confidence issue selected |
| 2 | Improve route labels, copy, semantics, or validation | Visitor can better understand route facts before clicking |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Route confidence polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Added `src/lib/route-confidence.ts` for shared route estimate labels, detail action labels, and verification guidance.
- Added `tests/components/route-confidence.test.ts` with focused coverage for route confidence copy.
- Improved flight cards with explicit "Prezzo stimato" labels, route-specific detail labels, visible verification guidance, and cleaner airport/month separators.
- Improved flight comparison mobile/desktop views with route-specific action labels, price estimate labels, a clearer mobile estimate block, and a keyboard-focusable detail button.
- Improved route drawer summary with full route facts and verification guidance, plus tighter dialog semantics and hidden decorative icons.
- Tightened route landing copy so visible hero/fact copy avoids broken punctuation and repeats the partner verification note.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 24 files / 78 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
