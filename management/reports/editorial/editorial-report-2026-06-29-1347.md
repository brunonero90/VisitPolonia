# Editorial Report — SPRINT-0030 Trust Hotfix (DEF-E008)

**Date:** 2026-06-29 13:47  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0030 — DEF-E008 Napoli/Wrocław airport copy fix  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1347.md`  
**Prior editorial:** `editorial-report-2026-06-29-1340.md` (SPRINT-0029 conditional)

---

## Executive summary

**Verdict: APPROVED — PASS**

DEF-E008 resolved: `napoli-wroclaw` now references **Capodichino** (not Palermo PMO) in both `emotionalSubtitle` and `whyThisRoute`. Spot-check of all 6 Napoli route keys confirms origin consistency — zero PMO in Napoli blocks; PMO retained only in `palermo-*` entries.

SPRINT-0029 wave-2 route editorial depth is now **fully approved**. Napoli routes cleared for promotion alongside Palermo.

---

## Fix verification

| Field | Before (DEF-E008) | After | Verdict |
|-------|-------------------|-------|---------|
| `whyThisRoute` | «da PMO» | «da Capodichino» | **Resolved** |
| `emotionalSubtitle` | — | «raggiungibile da Capodichino» | ✓ |

---

## Napoli wave-2 spot-check (6 routes)

| Route | Origin references | PMO leak | Verdict |
|-------|-------------------|----------|---------|
| `napoli-krakow` | Capodichino | None | ✓ |
| `napoli-warsaw` | Napoli, Campania; Modlin/Chopin | None | ✓ |
| `napoli-gdansk` | Napoli, scalo honest | None | ✓ |
| `napoli-wroclaw` | Capodichino (×2) | None | ✓ **Fixed** |
| `napoli-poznan` | Napoli, Capodichino congestion | None | ✓ |
| `napoli-katowice` | Da Napoli, KTW/KRK | None | ✓ |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| DEF-E008 closed | ✓ Approved |
| Napoli origin consistency | ✓ Approved |
| SPRINT-0029 conditional → full PASS | ✓ Approved |
| Palermo + Napoli G2 route promotion | ✓ Cleared |

**Editorial recommendation:** Merge SPRINT-0030. Wave-2 route editorial (24/48) editorially complete.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
