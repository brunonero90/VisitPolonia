# Platform Report - SPRINT-0058 Form Microcopy & Trust Signals

**Date:** 2026-07-02 18:42
**Sprint:** SPRINT-0058
**Scope:** Budget and trip email trust copy, input helper wiring

---

## Summary

Clarified the two high-intent email forms so users understand what they receive, that no exact prices or exclusive offers are promised, and how their email is used. The helper copy is now tied to each input with `aria-describedby`, while error IDs remain included when present.

---

## Deliverables

| Item | Status |
|------|--------|
| Budget email trust copy | Improved - summary plus useful VisitPolonia updates, no guaranteed prices |
| Trip email trust copy | Improved - summary plus useful VisitPolonia updates, no exclusive-offer promise |
| Privacy/subscription copy | Improved - email use and unsubscribe path are explicit |
| Input helper accessibility | Improved - helper copy is connected through `aria-describedby` |
| Tests | Not added - copy/accessibility wiring; gates cover integration |
| Test count | Unchanged at 32 |

---

## Gate results

| Gate | Result |
|------|--------|
| `npm run lint` | PASS |
| `npm run test` | PASS - 32/32 |
| `npm run build` | PASS - Next generated 84/84 |
| `npm run check:trust:full` | PASS - links 0 broken, routes 48/48, affiliates 48/48, smoke 78/78 |

---

## Next queued

SPRINT-0059 - Route Page Content Hierarchy.
