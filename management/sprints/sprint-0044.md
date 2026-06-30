# Sprint 0044 — Lint Zero & Build Reliability

**Sprint Number:** 0044  
**Status:** PLATFORM COMPLETE — team sign-off pending  
**Start:** 2026-06-29  
**End:** Open until all teams sign off

---

## Sprint Title

**Bulletproof Foundation — Lint Zero & Clean Builds**

---

## Business Goal

Founder directive: platform must work **100% with no errors**. First hardening sprint clears all ESLint failures and prevents corrupted `.next` cache from breaking production builds.

**CEO signal:** `management/signals/founder/ceo-directive-continuous-hardening.md`

---

## Known defects (founder audit 2026-06-29)

| ID | Issue | Severity |
|----|-------|----------|
| DEF-BLD-001 | `next build` fails when `.next/dev/types/routes.d.ts` is corrupted (stale dev artifact) | P0 |
| DEF-LINT-001 | `cookie-consent.tsx` — `react-hooks/set-state-in-effect` | P0 |
| DEF-LINT-002 | `flights-page-content.tsx` — same rule | P0 |
| DEF-LINT-003 | `hero.tsx` — same rule | P0 |
| DEF-LINT-004 | `trip-form.tsx` — same rule | P0 |
| DEF-LINT-005 | `seasonal-homepage.tsx` — same rule | P0 |
| DEF-LINT-006 | Unused vars: `blog/polonia-europa` page, `use-parallax.ts`, `image.service.ts` | P2 |

**Baseline:** `check:trust` ✅ 19/19 · `npm test` ✅ 8/8 · `npm run lint` ❌ 5 errors

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Fix all 5 `react-hooks/set-state-in-effect` errors | Refactor to React-recommended patterns (keyed state, lazy init, derive from props) — no eslint-disable unless justified |
| 2 | Fix 4 unused-var warnings | Remove or use |
| 3 | Build reliability | Document or script: clean build must pass from fresh clone + `npm ci && npm run build`. Investigate `.next/dev` pollution; add `prebuild` clean if needed |
| 4 | Add `check:lint` npm script | `eslint` with exit 0 required |
| 5 | Wire lint into deploy gate docs | Update `backlog.md` deploy gates |

---

## QA deliverables

| # | Deliverable |
|---|-------------|
| 1 | Confirm `npm run lint` → exit 0 |
| 2 | Full gate suite: `build && test && lint && check:trust` |
| 3 | Smoke 19/19 unchanged |
| 4 | Spot-check cookie banner, flights hub, hero, trip-designer after refactors |

---

## Creative / Editorial / Growth

| Team | Focus |
|------|-------|
| Creative | No visual regressions from client-component refactors |
| Editorial | No copy changes expected |
| Growth | Confirm conversion paths still 200 after flights/cookie fixes |

---

## Definition of done

- [ ] `npm run lint` → **0 errors, 0 warnings**
- [ ] `npm run build` → 84 pages
- [ ] `check:trust` → 19/19
- [ ] All four team completion signals filed

---

*Founder test: Can we ship with confidence that CI lint won't surprise us on deploy?*
