# Platform Report - Sprint 0084

**Date:** 2026-07-06 09:53  
**Sprint:** SPRINT-0084 - Destination Trust Crawl Assertions  
**Status:** Platform complete - team sign-off pending

## Outcome

- Added destination trust assertions to `scripts/lib/trust-utils.mjs`.
- Integrated destination assertions into `scripts/smoke-full.mjs`.
- Added `tests/trust/destination-trust-assertions.test.ts`.
- Full smoke now checks destination pages for planner, flights, route guide targets, required trust copy, and forbidden direct-booking claims.

## Verification

- `npm run test -- tests/trust/destination-trust-assertions.test.ts` - passed, 1 file / 5 tests
- `npm run lint` - passed
- `npm run test` - passed, 29 files / 100 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route/destination trust assertions

## Next

- SPRINT-0085 - Planner Result Action Polish is active for the next platform pass.
