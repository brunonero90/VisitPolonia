# Platform Report — SPRINT-0015 Confronta Hub

**Date:** 2026-06-29 10:43  
**Sprint:** SPRINT-0015 (P1 — Creative condition)  
**Scope:** `/confronta` hub index + navigation consolidation + smoke 10/10.

---

## Summary

Shipped comparison cluster hub with 3 card links (Croazia, Praga, Budapest) and consolidated discoverability — footer and `/flights` now point to a single hub entry instead of 3–4 inline comparison links. Budget calculator uses hub as primary with optional secondary deep links.

**Verification:** `npm run build` ✓ (75 pages) · `npm test` 8/8 ✓ · `npm run smoke` 10/10 ✓

---

## New page

| URL | File |
|-----|------|
| `/confronta` | `src/app/confronta/page.tsx` |

**Hero:** «Confronta la Polonia con altre mete» — honest framing, no propaganda

**Cards:**

| Comparison | Angle |
|------------|-------|
| Polonia vs Croazia | Mare Adriatico vs città e cultura |
| Polonia vs Praga | City break compatto vs multi-città |
| Polonia vs Budapest | Terme, Danubio vs varietà geografica |

**CTA:** `/strumenti/budget-viaggio-polonia`

---

## Navigation consolidation

| File | Before | After |
|------|--------|-------|
| `footer.tsx` | 3 comparison links | Single «Confronta destinazioni» → `/confronta` |
| `flights-page-content.tsx` | Budget + 3 comparisons | Budget + «Confronta destinazioni» → `/confronta` |
| `budget-calculator.tsx` | 3 comparison links | Hub primary + secondary Croazia/Praga/Budapest |

Reciprocal links **between** comparison pages unchanged.

---

## Smoke output (`npm run smoke`)

| URL | Status |
|-----|--------|
| `/flights` | **200** |
| `/flights?from=milano` | **200** |
| `/voli/milano/krakow` | **200** |
| `/strumenti/budget-viaggio-polonia` | **200** |
| `/trip-designer` | **200** |
| `/confronta` | **200** |
| `/confronta/polonia-vs-croazia` | **200** |
| `/confronta/polonia-vs-praga` | **200** |
| `/confronta/polonia-vs-budapest` | **200** |
| `/chi-siamo` | **200** |

**Result:** Smoke PASSED — 10/10 URLs returned 200

---

## Constraints honored

- No new comparison page
- Existing comparison URLs unchanged
- Honest editorial tone
