# Sprint 0083 - Route CTA Regression Assertions

**Sprint Number:** 0083
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-06
**End:** 2026-07-06 09:49

---

## Sprint Title

**Route CTA Regression Assertions**

---

## Business Goal

Make route page high-intent actions harder to break by asserting key CTA destinations, disclosure copy, and planner paths.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit route CTA assertion coverage | Highest-impact missing assertion selected |
| 2 | Add or improve focused regression coverage | Route CTA behavior becomes machine-checkable |
| 3 | Preserve route content and trust copy | No link, SEO, or conversion regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Route CTA regression assertion landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added route CTA target assertions to the full trust crawl.
- Required route pages to expose Skyscanner, trip planner, destination guide, and budget calculator CTA targets.
- Expanded `tests/trust/route-trust-assertions.test.ts` to lock the new failure messages.

## Verification

- `npm run test -- tests/trust/route-trust-assertions.test.ts` - passed, 1 file / 5 tests
- `npm run lint` - passed
- `npm run test` - passed, 28 files / 95 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route trust and CTA assertions
