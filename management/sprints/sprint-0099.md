# Sprint 0099 - Cookie Consent Reset Polish

**Sprint Number:** 0099
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 11:23

---

## Sprint Title

**Cookie Consent Reset Polish**

---

## Business Goal

Make it easier for users to understand how to change cookie choices after the banner is dismissed, without implying hidden tracking or adding fragile UI.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit cookie reset and consent-management copy | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Consent reset path becomes clearer or harder to regress |
| 3 | Preserve analytics opt-in behavior | No consent, analytics, or legal link regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Cookie consent reset polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `CookiePreferenceReset` on the Cookie Policy page so users can reopen the banner without manually editing localStorage.
- Added reset helper copy in `src/lib/cookie-consent.ts` clarifying that only the saved cookie choice is removed.
- Reset now dispatches the existing `vp-cookie-consent` event so the banner and analytics provider re-check consent.
- Extended `tests/components/cookie-consent.test.ts` around reset description, labels, and status copy.

## Verification

- `npm run test -- tests/components/cookie-consent.test.ts` - passed, 1 file / 5 tests
- `npm run lint` - passed
- `npm run test` - passed, 38 files / 137 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
