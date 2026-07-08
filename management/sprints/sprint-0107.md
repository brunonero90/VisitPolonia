# Sprint 0107 - Consent Copy Cross-Link Polish

**Sprint Number:** 0107
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 19:24

---

## Sprint Title

**Consent Copy Cross-Link Polish**

---

## Business Goal

Keep cookie, privacy, and GDPR consent copy connected so users can move between consent controls and data-rights explanations without confusion.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit consent cross-link copy | Highest-impact mismatch selected |
| 2 | Improve focused legal/form/cookie copy or assertions | Consent routes and controls explain each other clearly |
| 3 | Preserve reset, analytics, and legal routing behavior | No consent reset, analytics, link, or SEO regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Consent copy cross-link polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `PRIVACY_COOKIE_CONSENT_NOTE` to keep Privacy analytics copy aligned with Cookie Policy controls.
- Extended Cookie Policy link labels with a Privacy-page context so the consent route is explicit from both directions.
- Replaced the plain-text Cookie Policy mention in Privacy with a real `/cookies` link and accessible label.
- Updated privacy wayfinding tests to guard the cross-link and consent-control copy.

## Verification

- `npm run test -- tests/components/privacy-wayfinding.test.ts tests/components/legal-trust.test.ts tests/components/cookie-consent.test.ts` - passed, 3 files / 14 tests
- `npm run lint` - passed
- `npm run test` - passed, 39 files / 145 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions
