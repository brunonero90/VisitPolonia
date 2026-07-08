# Sprint 0106 - Email Provider Disclosure Polish

**Sprint Number:** 0106
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 14:48

---

## Sprint Title

**Email Provider Disclosure Polish**

---

## Business Goal

Make provider-level email handling clear across newsletter, budget, and trip requests without making forms feel legal-heavy.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit provider disclosure copy | Highest-impact mismatch selected |
| 2 | Improve focused form or legal copy/assertions | Email provider handling becomes clearer or harder to regress |
| 3 | Preserve form submission and privacy links | No validation, email, analytics, or legal route regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Email provider disclosure polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `EMAIL_PROVIDER_DISCLOSURE_NOTE` in `src/lib/email-capture-trust.ts`, explaining that configured email sending uses the email provider, Brevo when active, only for delivery, preferences, and cancellation.
- Appended the provider disclosure through `getEmailCaptureTrustNote`, which is already rendered by newsletter, budget, and trip email forms.
- Updated `tests/components/email-capture-trust.test.ts` to pin the concise provider disclosure across live and demo variants for all email flows.

## Verification

- `npm run test -- tests/components/email-capture-trust.test.ts tests/components/email-source-attribution.test.ts tests/components/form-error-privacy.test.ts tests/components/legal-trust.test.ts tests/api/newsletter-route.test.ts tests/api/budget-email-route.test.ts tests/api/trip-email-route.test.ts` - passed, 7 files / 27 tests
- `npm run lint` - passed
- `npm run test` - passed, 39 files / 144 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
