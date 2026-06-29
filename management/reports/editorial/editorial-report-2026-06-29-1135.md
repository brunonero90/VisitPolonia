# Editorial Report — SPRINT-0018 Trust Polish (Final Pass)

**Date:** 2026-06-29 11:35  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0018 — Trust Polish  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1127.md`  
**Prior editorial:** `editorial-report-2026-06-29-1120.md` (SPRINT-0017 integrity pass)

---

## Executive summary

**Verdict: APPROVED — PASS**

SPRINT-0018 closes the remaining SPRINT-0017 Minor backlog on homepage labels and Gdańsk geographic language in image alts and seasonal copy. No new pages; copy/alt-text only.

**Open editorial Critical: 0** — unchanged.

---

## Verification

| Item | Before (SPRINT-0017 residual) | After | Verdict |
|------|-------------------------------|-------|---------|
| Homepage families label | «Family friendly» | «Per famiglie» | **Resolved** |
| Homepage nature title | «Natura incontaminata» | «Natura accessibile» | **Resolved** |
| Nature description | «foreste primordiali» | «parchi raggiungibili in poche ore» | **Improved** |
| `images.ts` Gdańsk alts | — | «Case colorate sul fiume Motława…» | **Resolved** |
| `seasonal.ts` Gdańsk | — | «mercato sul Motława e facciate colorate» | **Resolved** |
| lungomare in images/seasonal | Risk on Gdańsk | Grep: zero in `images.ts` / `seasonal.ts` | **Pass** |

Croazia comparison retains correct Adriatic «lungomare» usage — appropriate.

---

## Residual Minor (non-blocking)

| Item | Location |
|------|----------|
| «mix perfetto» | `destinations.ts` Gdańsk card |
| «viaggio perfetto» | trip-designer hero/teaser |
| «decine di collegamenti quotidiani» | `why-poland.tsx` Voli rapidi |
| 36/48 voli route editorial | `route-editorial.ts` |
| Brevo riepilogo / legal P0 | unchanged |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| SPRINT-0017 homepage Minors closed | ✓ Approved |
| Gdańsk Motława consistency (images + seasonal) | ✓ Approved |
| No trust regressions | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0018. Trust polish phase complete for launch-readiness on copy; P0 legal and P2 Brevo remain pre-paid-ad gates.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
