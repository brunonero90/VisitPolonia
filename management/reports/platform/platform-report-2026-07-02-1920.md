# Platform Report - Sprint 0066

**Time:** 2026-07-02 19:20  
**Sprint:** 0066 - Cookie Consent Focus & Semantics  
**Status:** Platform complete - team sign-off pending

## Change

- Added shared cookie consent constants and action label helpers.
- Changed the cookie banner from non-modal dialog semantics to a polite labelled region.
- Reworded the icon-only close button label to state that it saves essential-only consent and closes.
- Added an action group label for cookie choices.
- Added visible keyboard focus styling to the icon-only close button.
- Added focused tests for consent storage/event names and action labels.

## Why

The banner does not block browsing, so region semantics fit better than dialog semantics. The close icon also saved essential-only consent, but its old label only said "Chiudi", which hid the effect from assistive-tech users.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 14 files / 49 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

## Next

Sprint 0067 is active: Interactive Map Keyboard Semantics.
