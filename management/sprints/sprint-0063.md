# Sprint 0063 - Motion Budget & Reduced-Motion Polish

**Sprint Number:** 0063
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-02
**End:** 2026-07-02 19:06

---

## Sprint Title

**Motion Budget & Reduced-Motion Polish**

---

## Business Goal

Keep the site feeling premium without making motion costly, distracting, or uncomfortable for visitors who prefer reduced motion.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit animation-heavy homepage, flights, and trip designer surfaces | Highest-impact motion issue selected |
| 2 | Improve reduced-motion behavior or trim unnecessary animation work | Better accessibility or less runtime motion cost |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Platform Completion Notes

- Audited animation-heavy homepage, flights, trip designer, discovery, and navigation surfaces.
- Added an app-wide Framer `MotionConfig` using the visitor browser reduced-motion preference.
- Stopped homepage hero image zoom loops and scroll-prompt bounce for reduced-motion visitors.
- Rendered the hero headline as plain text under reduced motion instead of word-by-word reveal.
- Added CSS reduced-motion fallback for CSS keyframes, transitions, scroll smoothness, and scroll snapping.
- Added focused tests for global policy, hero image motion, and scroll prompt behavior.

---

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 11 files / 39 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

---

## Definition of done

- [x] Motion/reduced-motion fix landed or documented
- [x] Verification green
- [x] Platform report filed
