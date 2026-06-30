# Platform Report — SPRINT-0034 Warsaw Attraction Visual Integrity

**Date:** 2026-06-29 14:24  
**Sprint:** SPRINT-0034 (BL-052)  
**Scope:** `images.ts`, `destination-guides.ts` — Warsaw guide attraction cards only. **82 pages** (unchanged).

---

## Summary

Closed deferred **BL-052**: Warsaw destination guide had 8 attractions sharing only 3 image keys (`warsawSkyline` ×4, `warsawOldTown` ×3, `warsawLazienki` ×2). Added 6 Warsaw-specific catalog keys and assigned one unique `imageKey` per attraction.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## New catalog keys (6)

| Key | Unsplash ID | Subject |
|-----|-------------|---------|
| `warsawPolin` | `photo-1731318800568-c8597e50cbc3` | POLIN Museum interior |
| `warsawPraga` | `photo-1747151142326-93cb190c29c5` | Praga street art / alternative culture |
| `warsawUprisingMuseum` | `photo-1714824749071-f9b3d431db81` | Warsaw museum building (night) |
| `warsawPalaceOfCulture` | `photo-1746945434504-d53bab2c7aa6` | Palace of Culture and Science |
| `warsawRoyalRoute` | `photo-1577133188553-ce18938175e9` | Wilanów Palace (royal residences) |
| `warsawRiverNight` | `photo-1541888946425-d81bb19240f5` | Warsaw river night skyline |

All keys have `IMAGE_METADATA` Italian alt text.

---

## Attraction imageKey assignments (`WARSAW_GUIDE`)

| Attraction | Before | After |
|------------|--------|-------|
| Città Vecchia | `warsawOldTown` | `warsawOldTown` |
| Palazzo della Cultura | `warsawSkyline` | `warsawPalaceOfCulture` |
| Łazienki Park | `warsawLazienki` | `warsawLazienki` |
| Museo POLIN | `warsawOldTown` | `warsawPolin` |
| Praga | `warsawSkyline` | `warsawPraga` |
| Museo dell'Insurrezione | `warsawOldTown` | `warsawUprisingMuseum` |
| Royal Route | `warsawLazienki` | `warsawRoyalRoute` |
| Vista notturna sul fiume | `warsawSkyline` | `warsawRiverNight` |

**Result:** 8 attractions → 8 unique keys. No wrong-city reuse.

---

## Constraints respected

- No new URLs or blog post #7
- G2 env deferred
- Hero `warsawSkyline` unchanged

---

## Deferred (Creative P0)

- Portrait photography gap
- `oscypek` product recognition (DEF-VIS-006)
