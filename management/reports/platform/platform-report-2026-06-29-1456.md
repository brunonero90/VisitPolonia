# Platform Report — SPRINT-0037 Poznań Attraction Visual Integrity

**Date:** 2026-06-29 14:56  
**Sprint:** SPRINT-0037 (DEF-VIS-002 carry-over)  
**Scope:** `images.ts`, `destination-guides.ts` — Poznań guide attraction cards only. **82 pages** (unchanged).

---

## Summary

Closed last major guide visual debt: Poznań had 8 attractions sharing only 3 keys (`poznanMarket` ×3, `poznanCathedral` ×2, `poznanCytadela` ×3). Added 5 Poznań-specific catalog keys including dedicated **Malta Lake** asset. Each attraction now has a unique `imageKey`.

Completes Warsaw → Gdańsk → Wrocław → Poznań visual trust arc.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## New catalog keys (5)

| Key | Unsplash ID | Subject |
|-----|-------------|---------|
| `poznanGoats` | `photo-1655063529079-23ded6d69b0d` | Town hall clock tower (Koziołki ritual) |
| `poznanMaltaLake` | `photo-1543276745-babb10c07622` | Malta Lake bridge |
| `poznanImperialCastle` | `photo-1520425534612-33819d8f3b81` | Imperial Castle facades |
| `poznanSrodka` | `photo-1664490336676-1680321c3176` | Śródka mural district |
| `poznanStaryBrowar` | `photo-1545320069-7bb7f8bd6f2e` | Bałtyk tower / modern Poznań skyline |

All keys have `IMAGE_METADATA` with `location: "Poznań"`.

---

## Attraction imageKey assignments (`POZNAN_GUIDE`)

| Attraction | Before | After |
|------------|--------|-------|
| Stary Rynek | `poznanMarket` | `poznanMarket` |
| Capretti del municipio | `poznanMarket` | `poznanGoats` |
| Ostrów Tumski | `poznanCathedral` | `poznanCathedral` |
| Cytadela | `poznanCytadela` | `poznanCytadela` |
| Malta Lake | `poznanCytadela` | `poznanMaltaLake` |
| Imperial Castle | `poznanCathedral` | `poznanImperialCastle` |
| Śródka | `poznanCytadela` | `poznanSrodka` |
| Stary Browar | `poznanMarket` | `poznanStaryBrowar` |

**Result:** 8 attractions → 8 unique keys. Cathedral/market/Cytadela reuse eliminated.

---

## Constraints respected

- No new URLs or blog post #7
- G2 env deferred
- Hero `poznanMarket` unchanged

---

## Deferred

- Founder portrait / oscypek (P0 assets)
- Creative may refine `poznanStaryBrowar` (Bałtyk tower vs brewery interior)
