# Sprint 0069 - Budget Result Semantics

**Sprint Number:** 0069
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 09:40

---

## Sprint Title

**Budget Result Semantics**

---

## Business Goal

Make changing budget estimates easier to understand for screen reader and keyboard users as trip inputs change.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit budget calculator output, range control, and selected filters | Highest-impact result semantic issue selected |
| 2 | Improve result labels or live announcement behavior | Estimate changes are easier to understand |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Platform Completion Notes

- Audited budget calculator output, day range control, selected filters, and changing estimate result.
- Added shared budget result helpers for live result labels and day range value text.
- Day range now exposes `aria-valuetext` such as "7 giorni".
- Budget estimate area is now a labelled result section with summary and disclaimer descriptions.
- Total estimate is now rendered as an `output` with an accessible summary label.
- Estimate changes now update a polite, atomic screen-reader status summary.
- Added focused tests for result label and range value text.

---

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 17 files / 59 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

---

## Definition of done

- [x] Budget result semantic fix landed or documented
- [x] Verification green
- [x] Platform report filed
