# Sprint 0067 - Interactive Map Keyboard Semantics

**Sprint Number:** 0067
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-02
**End:** 2026-07-03 09:26

---

## Sprint Title

**Interactive Map Keyboard Semantics**

---

## Business Goal

Make the homepage map feel clear for keyboard and assistive-tech users while preserving the visual exploration experience.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit map city focus, roles, labels, and selected-state behavior | Highest-impact issue selected |
| 2 | Improve semantic or keyboard behavior | Map points are easier to discover and operate |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Platform Completion Notes

- Audited homepage map city focus, roles, labels, activation keys, and selected-state behavior.
- Added shared map interaction helpers for activation keys and action labels.
- Map markers now expose `aria-pressed` so selected state is announced.
- Focused markers now preview their city just like hovered markers.
- Space activation now calls `preventDefault`, avoiding accidental page scroll while selecting a marker.
- Close button now names the active city and has a visible keyboard focus ring.
- Added focused tests for marker activation keys, marker labels, selected-state labels, and close labels.

---

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 15 files / 53 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

---

## Definition of done

- [x] Map keyboard/semantic fix landed or documented
- [x] Verification green
- [x] Platform report filed
