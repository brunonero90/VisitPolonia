# Sprint 0105 - Form Privacy Regression Polish

**Sprint Number:** 0105
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 14:42

---

## Sprint Title

**Form Privacy Regression Polish**

---

## Business Goal

Keep form-level privacy copy, analytics assertions, and legal-page expectations aligned as the email capture trust language evolves.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit form privacy regression coverage | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Form privacy expectations become clearer or harder to regress |
| 3 | Preserve form submission and analytics behavior | No validation, email, analytics, or legal route regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Form privacy regression polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `getEmailPayloadSummary` in `src/lib/email-source-attribution.ts` so newsletter, budget, and trip payload field lists have one shared source.
- Rebuilt `getEmailSourceAttributionNote` from those shared summaries to preserve visible form and legal wording.
- Updated `src/lib/form-error-privacy.ts` so retry/error copy uses the same payload summaries and cannot drift into vague "dati della stima" or "riepilogo itinerario" wording.
- Expanded `tests/components/email-source-attribution.test.ts` and `tests/components/form-error-privacy.test.ts` to pin the shared summaries and retry-copy alignment.

## Verification

- `npm run test -- tests/components/form-error-privacy.test.ts tests/components/email-source-attribution.test.ts tests/components/legal-trust.test.ts tests/api/newsletter-route.test.ts tests/api/budget-email-route.test.ts tests/api/trip-email-route.test.ts tests/analytics/analytics.test.ts` - passed, 7 files / 26 tests
- `npm run lint` - passed
- `npm run test` - passed, 39 files / 143 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
