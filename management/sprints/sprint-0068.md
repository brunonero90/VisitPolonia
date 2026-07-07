# Sprint 0068 - Form Live Status Announcements

**Sprint Number:** 0068
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-03
**End:** 2026-07-03 09:33

---

## Sprint Title

**Form Live Status Announcements**

---

## Business Goal

Make form validation, loading, and success states easier to understand for screen reader and keyboard users.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit newsletter, trip email, budget email, and calculator status surfaces | Highest-impact status announcement issue selected |
| 2 | Improve live region or status semantics | Form state changes are announced more clearly |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Platform Completion Notes

- Audited newsletter, trip email, budget email, and budget calculator status surfaces.
- Added shared `getFormLiveStatus` helper for loading/success announcements while leaving alert regions to handle errors.
- Newsletter now exposes success as a polite status and announces loading to screen readers.
- Trip email and budget email submit buttons now expose busy state.
- Trip email and budget email forms now announce loading through polite screen-reader-only status regions.
- Added focused tests for loading, success, error silence, and idle silence behavior.

---

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 16 files / 57 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

---

## Definition of done

- [x] Form status announcement fix landed or documented
- [x] Verification green
- [x] Platform report filed
