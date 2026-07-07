# Platform Report - Sprint 0067

**Time:** 2026-07-03 09:26  
**Sprint:** 0067 - Interactive Map Keyboard Semantics  
**Status:** Platform complete - team sign-off pending

## Change

- Added shared map interaction helpers for activation keys and action labels.
- Added `aria-pressed` to city markers so selected state is exposed.
- Made focused city markers preview the city popup like hover.
- Prevented Space key activation from scrolling the page while toggling markers.
- Improved the popup close button with a city-specific label and visible focus ring.
- Added focused tests for map activation keys, marker labels, selected-state labels, and close labels.

## Why

The map already had clickable and focusable city markers, but keyboard users did not get hover-equivalent preview, selected state, or safe Space-key behavior. The fix makes the same exploration path clearer without changing the visual design.

## Verification

- `npm run lint` - passed
- `npm run test` - passed, 15 files / 53 tests
- `npm run build` - passed, 84/84 pages
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs

## Next

Sprint 0068 is active: Form Live Status Announcements.
