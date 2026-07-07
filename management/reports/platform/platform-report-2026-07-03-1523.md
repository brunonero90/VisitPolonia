# Platform Report - Sprint 0077

**Date:** 2026-07-03 15:23  
**Sprint:** SPRINT-0077 - Trust Crawl Assertions  
**Status:** Platform complete - team sign-off pending

## Outcome

- Added route trust assertion helpers to `scripts/lib/trust-utils.mjs`.
- Updated `scripts/smoke-full.mjs` so full smoke still checks 200s, and now also checks every `/voli/...` page for required trust copy.
- Route crawl now requires "Prezzo stimato", no-direct-booking copy, affiliate disclosure, no-ticket-sale copy, and editorial estimate guidance.
- Route crawl now blocks direct checkout/payment/booking claims tied to VisitPolonia plus guaranteed price/exclusive-offer wording.
- Added `tests/trust/route-trust-assertions.test.ts` with focused coverage for required text, forbidden claims, and non-route exclusions.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 25 files / 82 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs with route trust assertions

## Next

- SPRINT-0078 - Mobile Route Polish is active for the next platform pass.
