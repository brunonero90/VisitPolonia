# Platform Report — SPRINT-0014 Polonia vs Budapest Comparison

**Date:** 2026-06-29 10:20  
**Sprint:** SPRINT-0014 (P1 — Growth)  
**Scope:** `/confronta/polonia-vs-budapest` + comparison cluster discoverability + smoke 9/9.

---

## Summary

Shipped third comparison page in the honest debate series — thermal/Danube angle distinct from Croazia (sea) and Praga (city break). Updated footer, budget calculator, flights hub, and reciprocal cross-links. Smoke matrix extended to 9 URLs.

**Verification:** `npm run build` ✓ (74 pages) · `npm test` 8/8 ✓ · `npm run smoke` 9/9 ✓

---

## New page

| URL | Files |
|-----|-------|
| `/confronta/polonia-vs-budapest` | `comparison-polonia-budapest.ts`, `polonia-vs-budapest/page.tsx` |

**Sections:** Costo · Città e cultura · Natura e terme · Voli dall'Italia · Per chi conviene Polonia / Budapest

**Budapest credited:** Széchenyi terme, Danubio, Buda Castle, ruin bars, compact city break

**Poland credited:** multi-city trips, Masuria, Baltic, value

---

## Link audit

| Type | Links |
|------|-------|
| `/voli/*` | milano/warsaw, roma/krakow, venezia/warsaw, milano/krakow, bologna/krakow (5) |
| `/destinations/*` | warsaw, krakow, gdansk |
| Tools | `/strumenti/budget-viaggio-polonia` |
| Cross-compare | Croazia ↔ Praga ↔ Budapest (reciprocal) |

---

## Discoverability updates

| Location | Change |
|----------|--------|
| `footer.tsx` | 3 comparison links (Croazia, Praga, Budapest) |
| `budget-calculator.tsx` | Footer links all 3 comparisons |
| `flights-page-content.tsx` | Added Budapest link |
| Croazia + Praga pages | Reciprocal link to Budapest |
| `sitemap.ts` | +1 URL |
| `scripts/smoke.mjs` | +1 URL (9 total) |

---

## Smoke output (`npm run smoke`)

| URL | Status |
|-----|--------|
| `/flights` | **200** |
| `/flights?from=milano` | **200** |
| `/voli/milano/krakow` | **200** |
| `/strumenti/budget-viaggio-polonia` | **200** |
| `/trip-designer` | **200** |
| `/confronta/polonia-vs-croazia` | **200** |
| `/confronta/polonia-vs-praga` | **200** |
| `/confronta/polonia-vs-budapest` | **200** |
| `/chi-siamo` | **200** |

**Result:** Smoke PASSED — 9/9 URLs returned 200

---

## Constraints honored

- Exactly 1 new page
- No `/confronta` hub index
- No new email capture
- Honest tone — «nessuno dei due è megliore in assoluto»
