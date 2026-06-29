# Platform Report — SPRINT-0003 Destination Visual Integrity

**Date:** 2026-06-25 16:46  
**Sprint:** SPRINT-0003 (P0)  
**Scope:** `destination-guides.ts`, `images.ts`, alt-text wiring in destination/homepage components — no layout or feature changes.

---

## Summary

Fixed geographically and gastronomically wrong destination guide images, added 6 new catalog keys, wired `getImageAlt()` across food and attraction surfaces, and reduced attraction image reuse on Poznań, Gdańsk, and Wrocław.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓  
**Grep:** No `warsawLazienki` on Poznań Cytadela · No `malborkCastle` on Wieliczka ✓

---

## New catalog keys (6)

| Key | Unsplash ID | Subject |
|-----|-------------|---------|
| `wieliczkaSaltMine` | `photo-1689534383913-6d2ffc79797e` | Salt mine chamber / chandelier |
| `poznanCytadela` | `photo-1702390563333-969c6b9fa566` | Park / green space Poznań |
| `poznanCathedral` | `photo-1691183336308-fa8e5bbce957` | Poznań cathedral / historic architecture |
| `poznanRogal` | `photo-1509440159596-0249088772ff` | Pastry / regional sweet |
| `gdanskSeafood` | `photo-1544025162-d76694265947` | Smoked fish / seafood platter |
| `wroclawCentennialHall` | `photo-1578662996442-48f60103fc96` | Hala Stulecia dome |

All keys have `IMAGE_METADATA` Italian alt text.

---

## foodImageKey changes

| City | Before | After | Rationale |
|------|--------|-------|-----------|
| Kraków | `pierogi` | `pierogi` | Kept — matches primary dish list |
| Warsaw | `paczki` | `zurek` | Soup aligned with milk-bar cuisine; pączki listed but not hero |
| Gdańsk | `pierogi` | `gdanskSeafood` | Baltic fish/seafood focus in food list |
| Wrocław | `bigos` | `pierogiCooked` | Śląski pieróg is primary; bigos not in list |
| Poznań | `paczki` | `poznanRogal` | Rogal świętomarciński is signature dish |
| Zakopane | `oscypek` | `oscypek` | Kept |

---

## Attraction imageKey changes

### Kraków
| Attraction | Before | After |
|------------|--------|-------|
| Miniera di Wieliczka | `malborkCastle` | `wieliczkaSaltMine` |

### Gdańsk
| Attraction | Before | After |
|------------|--------|-------|
| Centro Solidarność | `gdanskWaterfront` | `gdanskHarbour` |
| Oliwa | `gdanskWaterfront` | `gdanskHarbour` |

`gdanskWaterfront` uses: 2 (Długi Targ, Tramonto Motława) — down from 5.

### Wrocław
| Attraction | Before | After |
|------------|--------|-------|
| Hala Stulecia | `wroclawMarket` | `wroclawCentennialHall` |

`wroclawMarket` uses: 2 (Rynek, Ponte Grunwaldzki).

### Poznań
| Attraction | Before | After |
|------------|--------|-------|
| Ostrów Tumski | `poznanMarket` | `poznanCathedral` |
| Cytadela | `warsawLazienki` | `poznanCytadela` |
| Imperial Castle | `poznanMarket` | `poznanCathedral` |
| Śródka | `poznanMarket` | `poznanCytadela` |

`poznanMarket` uses: 3 (Stary Rynek, Capretti, Stary Browar) — down from 6.

---

## Components wired to `getImageAlt()`

| Component | Change |
|-----------|--------|
| `city-food-section.tsx` | `getImageAlt(guide.foodImageKey)` |
| `food.tsx` | `getImageAlt(item.imageKey)` via new `imageKey` on `FoodItem` |
| `experiences.tsx` | `getImageAlt(exp.imageKey)` via new `imageKey` on `Experience` |
| `top-attractions.tsx` | `getImageAlt(key, attraction.name)` fallback |

`getImageAlt()` now accepts optional fallback string.

---

## Files changed

- `src/content/images.ts`
- `src/content/destination-guides.ts`
- `src/content/food.ts`
- `src/content/experiences.ts`
- `src/components/destination/city-food-section.tsx`
- `src/components/destination/top-attractions.tsx`
- `src/components/sections/food.tsx`
- `src/components/sections/experiences.tsx`

---

## Remaining limitations

1. **Warsaw food hero** — `zurek` used; primary listed dish is zupa pomidorowa (no dedicated key).
2. **Oliwa cathedral** — uses `gdanskHarbour` (port architecture, not baroque cathedral interior).
3. **Imperial Castle Poznań** — shares `poznanCathedral` key (castle vs cathedral).
4. **Malta Lake Poznań** — still uses `masuriaAerial` (lakes theme, not Poznań).
5. **Warsaw attractions** — POLIN, Praga, Insurrezione still reuse `warsawOldTown` / `warsawSkyline` (deferred BL-052).
6. **New Unsplash assets** — Poland-tagged best-effort; not all independently verified by landmark name in metadata.
