# Sprint 0098 - Newsletter Preference Trust Polish

**Sprint Number:** 0098
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 11:16

---

## Sprint Title

**Newsletter Preference Trust Polish**

---

## Business Goal

Make newsletter preference, unsubscribe, and email expectation copy clearer so users understand consent, editorial updates, and delivery limits before submitting.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit newsletter preference and consent cues | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Email expectation language becomes clearer or harder to regress |
| 3 | Preserve newsletter validation and privacy behavior | No validation, privacy, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Newsletter preference trust polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Strengthened newsletter capture trust copy before submit.
- Clarified that live newsletter email must allow disiscrizione or preference changes.
- Clarified demo mode records the request but does not send newsletters until live preference and unsubscribe handling is in place.
- Extended `tests/components/email-capture-trust.test.ts` around newsletter preference and delivery expectations.

## Verification

- `npm run test -- tests/components/email-capture-trust.test.ts` - passed, 1 file / 4 tests
- `npm run lint` - passed
- `npm run test` - passed, 38 files / 135 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
