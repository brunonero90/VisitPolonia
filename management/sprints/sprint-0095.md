# Sprint 0095 - Analytics Consent Trust Polish

**Sprint Number:** 0095
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 10:58

---

## Sprint Title

**Analytics Consent Trust Polish**

---

## Business Goal

Make analytics, newsletter, and tracking-adjacent copy consistently explain consent, privacy-safe measurement, affiliate clicks, and user control.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit consent and analytics trust cues | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Consent/tracking language becomes clearer or harder to regress |
| 3 | Preserve analytics and privacy behavior | No consent, SEO, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Analytics consent trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added shared analytics consent trust copy for cookie banner and newsletter surfaces.
- Clarified that analytics run only after consent and do not store email or form contents in events.
- Clarified affiliate click measurement as partner/route/page metadata, with price and purchase staying on partner sites.
- Added newsletter analytics copy explaining that newsletter tracking records only the request source.
- Added `tests/components/analytics-consent-trust.test.ts`.

## Verification

- `npm run test -- tests/components/analytics-consent-trust.test.ts tests/analytics/analytics.test.ts tests/components/cookie-consent.test.ts` - passed, 3 files / 10 tests
- `npm run lint` - passed
- `npm run test` - passed, 36 files / 129 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
