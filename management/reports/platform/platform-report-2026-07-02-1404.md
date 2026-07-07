# Platform Report - SPRINT-0051 Analytics & Event Hygiene

**Date:** 2026-07-02 14:04
**Sprint:** SPRINT-0051
**Scope:** Conversion event hygiene, PII avoidance, client-only tracking

---

## Summary

Hardened analytics events so newsletter tracking no longer carries email PII, destination view tracking runs on the client instead of during server render, and analytics helpers have focused tests.

---

## Deliverables

| Item | Status |
|------|--------|
| Newsletter analytics PII | Fixed - event now sends `source`, never email |
| GA4 newsletter mapping | Fixed - uses event source |
| Destination view tracking | Fixed - moved to client `DestinationViewTracker` |
| Analytics safety tests | Added - 4 focused tests |
| Test count | Increased from 21 to 25 |

---

## Gate results

| Gate | Result |
|------|--------|
| `npm run lint` | PASS |
| `npm test` | PASS - 25/25 |
| `npm run build` | PASS - Next generated 84/84 |
| `npm run check:trust:full` | PASS - links 0 broken, routes 48/48, affiliates 48/48, smoke 78/78 |

---

## Next queued

SPRINT-0052 - Client State & Hydration Hardening.
