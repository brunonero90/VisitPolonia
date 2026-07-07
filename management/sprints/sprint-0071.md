# Sprint 0071 - Blog Article Semantics

**Sprint Number:** 0071
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 10:04

---

## Sprint Title

**Blog Article Semantics**

---

## Business Goal

Make editorial blog pages easier to scan, share, and navigate for readers using keyboard and assistive tech.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit blog article regions, section labels, and CTA links | Highest-impact semantic issue selected |
| 2 | Improve article landmarks, headings, or related-link context | Blog reading flow is clearer |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Blog semantic fix landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Added shared blog semantics helpers for article labels, back-link labels, card labels, and stable heading ids.
- Labeled the blog index hero and article groups, including card title/description relationships and specific read-link labels.
- Labeled all blog article hero regions, article landmarks, content sections, and planning CTA blocks.
- Marked decorative blog icons and arrow icons as hidden from assistive tech.
- Added focused Vitest coverage for blog semantic helpers.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 19 files / 63 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
