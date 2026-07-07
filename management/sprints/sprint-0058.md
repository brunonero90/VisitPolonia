# Sprint 0058 - Form Microcopy & Trust Signals

**Sprint Number:** 0058
**Status:** PLATFORM COMPLETE - Team sign-off pending
**Start:** 2026-07-02
**End:** 2026-07-02 18:42

---

## Sprint Title

**Form Microcopy & Trust Signals**

---

## Business Goal

Make high-intent form moments clearer and more reassuring without overpromising live booking or exact prices.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit newsletter, budget email, trip email, and planner submit copy | Highest-impact trust gap fixed |
| 2 | Improve one form trust/microcopy path | Honest copy, no stale claims, no layout regression |
| 3 | Add focused tests when practical | Test count increases or reason documented |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Form trust/microcopy fix landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform completion notes

- Clarified budget email and trip email helper copy so users know they receive the requested summary plus useful VisitPolonia updates.
- Made the no-price-guarantee/no-exclusive-offer promise explicit in both high-intent forms.
- Connected helper copy to each email input through `aria-describedby`, keeping error text included when present.
- Kept the subscription/privacy copy honest about how the email is used and how to unsubscribe.
- No new unit test added because this is presentational trust copy and accessibility wiring; lint/build/trust gates verified integration.

## Verification

- `npm run lint` - PASS
- `npm run test` - PASS, 32/32
- `npm run build` - PASS, Next generated 84/84
- `npm run check:trust:full` - PASS, links 0 broken, routes 48/48, affiliates 48/48, smoke 78/78
