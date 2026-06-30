# Sprint 0045 — API Resilience & Error Surfaces

**Sprint Number:** 0045  
**Status:** ACTIVE  
**Start:** 2026-06-29  
**End:** Open until all teams sign off

---

## Sprint Title

**Bulletproof APIs — Consistent Errors & Route Recovery**

---

## Business Goal

Harden all user-facing API routes and error recovery so failures never surface as blank screens or cryptic 500s. Part of founder continuous-hardening directive.

**Pipeline:** `management/sprints/sprint-queue.md`

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Harden `/api/newsletter`, `/api/budget-email`, `/api/trip-email` | Consistent JSON shape `{ ok, error? }`; correct HTTP status (400 validation, 429 rate-limit ready, 500 only for unexpected); no stack traces in response |
| 2 | Malformed JSON body handling | `POST` with invalid JSON → 400 with Italian message |
| 3 | Route-level `error.tsx` | Add for `/flights`, `/trip-designer`, `/destinations/[slug]` — branded fallback, link home |
| 4 | Root `error.tsx` + `global-error.tsx` if missing | Branded recovery UI |
| 5 | Gate suite | `build && test && check:lint && check:trust` all pass |

---

## QA deliverables

| # | Deliverable |
|---|-------------|
| 1 | API negative tests: empty body, bad email, malformed JSON |
| 2 | Confirm error pages render (force error in dev or document manual check) |
| 3 | Smoke 19/19 unchanged |

---

## Creative / Editorial / Growth

| Team | Focus |
|------|-------|
| Creative | Error page matches brand tone |
| Editorial | Italian error copy honest, not corporate |
| Growth | Email gates still convert after API hardening |

---

## Definition of done

- [ ] All API routes return consistent error JSON
- [ ] Route error boundaries live on money pages
- [ ] Full gate suite green
- [ ] Four team completion signals filed
