# Sprint 0062 - Performance Hints & Image Priority

**Sprint Number:** 0062
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-02
**End:** 2026-07-02 19:00

---

## Sprint Title

**Performance Hints & Image Priority**

---

## Business Goal

Keep visually rich pages fast by using image priority, sizes, and loading behavior deliberately.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit image-heavy homepage, route, destination, and flight cards | Highest-impact image hint issue fixed |
| 2 | Improve one image priority/sizes/loading path | Better LCP or less unnecessary eager loading |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Platform Completion Notes

- Audited image-heavy homepage, flights, route, and destination paths.
- Fixed the highest-impact eager-loading issue in flight route cards: cards are now lazy by default instead of preloading the first three images on pages that already have a priority hero.
- Added an explicit `priority` escape hatch for any future above-the-fold route card use.
- Tightened route card `sizes` to a capped responsive policy instead of broad desktop `33vw` loading.
- Added focused regression coverage for the route card image policy.

---

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 10 files / 35 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

---

## Definition of done

- [x] Performance/image hint fix landed or documented
- [x] Verification green
- [x] Platform report filed
