# Sprint 0086 - Email Capture Trust Alignment

**Sprint Number:** 0086
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 10:03

---

## Sprint Title

**Email Capture Trust Alignment**

---

## Business Goal

Make newsletter, budget, and trip email capture trust cues consistent so users understand what is saved, what is simulated, and what happens next.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit email capture trust copy | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Capture promise becomes clearer or harder to regress |
| 3 | Preserve API and conversion behavior | No email, validation, or analytics regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Email capture trust alignment landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `src/lib/email-capture-trust.ts` for shared newsletter, budget, and trip email trust notes.
- Reused the shared trust note in newsletter, budget calculator, and trip itinerary email capture forms.
- Clarified live vs demo capture behaviour and no-guaranteed-price language.
- Added `tests/components/email-capture-trust.test.ts`.

## Verification

- `npm run test -- tests/components/email-capture-trust.test.ts` - passed, 1 file / 4 tests
- `npm run lint` - passed
- `npm run test` - passed, 31 files / 109 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions
