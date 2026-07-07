# Sprint 0047 - API Route Tests & Service Coverage

**Sprint Number:** 0047
**Status:** PLATFORM COMPLETE - team sign-off pending
**Start:** 2026-07-02
**End:** Open until all teams sign off

---

## Sprint Title

**Test Coverage - APIs & Critical Services**

---

## Business Goal

Add automated tests for the three email API routes and key validation paths so regressions are caught before deploy.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Vitest tests for `newsletter`, `budget-email`, `trip-email` route handlers | Happy path + validation failures + malformed JSON |
| 2 | Tests for `newsletterSchema` and related Zod schemas at boundary values | In `tests/validation/` or new `tests/api/` |
| 3 | `npm test` count increases; all pass | Document new count in platform report |
| 4 | Gate suite green | build + lint + trust |

---

## QA deliverables

| # | Deliverable |
|---|-------------|
| 1 | Confirm test coverage on all three API routes |
| 2 | No flaky tests in CI |

---

## Definition of done

- [x] >=3 new API test files or equivalent coverage
- [x] `npm test` all green
- [ ] Four team completion signals filed
