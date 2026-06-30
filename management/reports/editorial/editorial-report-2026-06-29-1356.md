# Editorial Report — SPRINT-0031 Wave-3 Route Editorial Depth

**Date:** 2026-06-29 13:56  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0031 — 12 wave-3 route editorial entries  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1354.md`  
**Prior editorial:** `editorial-report-2026-06-29-1347.md` (SPRINT-0030 DEF-E008 fix)

---

## Executive summary

**Verdict: APPROVED — PASS**

All 12 new northern-hub secondary-destination blocks meet trust bar. Wrocław and Poznań are differentiated from Kraków without propaganda; all four Katowice entries disclose KTW→Cracovia ~1h transfer honestly. Origin grep audit clean — PMO confined to `palermo-*` keys post–DEF-E008.

**36/48 routes** (75%) now editorially approved.

---

## Block-by-block review (12 new entries)

### Milano (3)

| Route | Wrocław/Poznań vs KRK | KTW honesty | Origin | Verdict |
|-------|----------------------|-------------|--------|---------|
| `milano-wroclaw` | «meno saturata», alternative if seen Cracovia | — | Malpensa/Orio | ✓ |
| `milano-poznan` | Western Poland, vs Balice pricing | — | Milano–Poznań | ✓ |
| `milano-katowice` | — | ~1h bus/treno, not KRK centre | Da Milano | ✓ |

### Roma (3)

| Route | Differentiation | KTW honesty | Origin | Verdict |
|-------|-----------------|-------------|--------|---------|
| `roma-wroclaw` | Less crowded than Balice | — | Fiumicino/Ciampino | ✓ |
| `roma-poznan` | vs Roma–Cracovia compare | — | Roma–Poznań | ✓ |
| `roma-katowice` | «non sul Rynek» subtitle | ~1h; Balice better for tight weekend | Fiumicino | ✓ |

### Bologna (3)

| Route | Differentiation | KTW honesty | Origin | Verdict |
|-------|-----------------|-------------|--------|---------|
| `bologna-wroclaw` | vs Cracovia crowding | — | Marconi | ✓ |
| `bologna-poznan` | vs Cracovia character | — | Bologna/Appennino | ✓ |
| `bologna-katowice` | — | ~1h to Cracovia centre | Marconi/Bologna | ✓ |

### Venezia (3)

| Route | Differentiation | KTW honesty | Origin | Verdict |
|-------|-----------------|-------------|--------|---------|
| `venezia-wroclaw` | Second-trip Poland, less touristy | — | Treviso/Marco Polo | ✓ |
| `venezia-poznan` | vs Venezia–Cracovia | — | Treviso | ✓ |
| `venezia-katowice` | KTW price vs KRK | ~1h; 2-night time budget | Treviso | ✓ |

---

## Origin grep audit

| Origin family | PMO leak | Wrong airport refs | Verdict |
|---------------|----------|-------------------|---------|
| Milano (3 new) | None | None | ✓ |
| Roma (3 new) | None | None | ✓ |
| Bologna (3 new) | None | None | ✓ |
| Venezia (3 new) | None | None | ✓ |
| Palermo (existing) | PMO in `palermo-warsaw`, `palermo-wroclaw` only | Correct | ✓ |
| Napoli (existing) | None post–DEF-E008 | Capodichino on wroclaw | ✓ |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| No propaganda / false direct claims | ✓ Approved |
| Wrocław/Poznań vs Kraków differentiation | ✓ Approved |
| KTW transfer honesty (4/4 Katowice) | ✓ Approved |
| Origin consistency audit | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0031. Northern-hub Wrocław/Poznań/Katowice routes cleared for promotion.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
