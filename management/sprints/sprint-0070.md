# Sprint 0070 - Comparison Page Semantics

**Sprint Number:** 0070
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 09:51

---

## Sprint Title

**Comparison Page Semantics**

---

## Business Goal

Make country and city comparison pages easier to scan and understand for keyboard and assistive-tech users.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit comparison cards, score tables, and CTA labels | Highest-impact semantic issue selected |
| 2 | Improve labels, headings, or selected context | Comparison content is easier to navigate |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Comparison semantic fix landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Added shared comparison semantics helpers for stable article labels, section heading ids, hub card labels, and back-link context.
- Labeled comparison hub hero, comparison list, and budget CTA section.
- Added `aria-labelledby`/`aria-describedby` context to hub cards so each card exposes destination title plus comparison angle.
- Labeled all comparison detail heroes, article regions, content sections, and planning CTA blocks.
- Marked decorative comparison icons as hidden from assistive tech.
- Added focused Vitest coverage for comparison semantic helpers.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 18 files / 61 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
