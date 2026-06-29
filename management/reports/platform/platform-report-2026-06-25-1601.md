# Platform Report — SPRINT-0001 Visual Authenticity & Image Integrity

**Date:** 2026-06-25 16:01  
**Sprint:** SPRINT-0001 (P0)  
**Scope:** Centralized image catalog and content metadata only — no UI, layout, animation, or architecture changes.

---

## Summary

Audited every image consumed via `getPolandImage()` across Hero, Discovery Journey, Gallery, Experiences, AI Planner, Flight pages, Destination pages, Food section, and Testimonials. Replaced 8 incorrect or duplicate assets, added 1 new catalog key (`pierogiCooked`), and expanded `IMAGE_METADATA` + `getImageAlt()` for food and landmark keys.

**Verification:** `npm run build` ✓ · `npm test` (8/8) ✓

---

## Images Replaced

| Key | Previous ID | New ID | Reason |
|-----|-------------|--------|--------|
| `zurek` | `photo-1682930334366-fb53c4c5cd51` | `photo-1738587678478-eb8f059e49f6` | Old asset was a pile of pastries, not żurek soup |
| `bigos` | `photo-1662116663511-9d79d49da183` | `photo-1697546307745-c05002aa1c1e` | Old asset was a cooked pierogi plate (Warsaw), not bigos stew |
| `paczki` | `photo-1551024506-0bccd828d307` | `photo-1612987923692-2e8d3d298f88` | Generic glazed donuts; new asset tagged as Polish pączki |
| `oscypek` | `photo-1592408512988-1ea1786749cf` | `photo-1662116706660-b07e2bd83700` | Generic cheese block; replaced with Poland food-series cheese |
| `sopotPier` | *(duplicate of `gdanskHarbour`)* | `photo-1603495745308-c805c9f7021c` | Duplicate harbour image; now shows Sopot wooden pier |
| `bieszczadyPanorama` | *(duplicate of `tatraValley`)* | `photo-1616244013240-227ec9abfefb` | Duplicate Tatra valley; now Bieszczady panorama |
| `masuriaSailing` | `photo-1483639250144` | `photo-1707047583350-4750870da220` | Winter forest aerial mislabeled as sailing; now sailboat on Mazury lakes |

### New catalog key

| Key | ID | Purpose |
|-----|-----|---------|
| `pierogiCooked` | `photo-1662116663511-9d79d49da183` | Former misused `bigos` image — correct cooked pierogi plate for Traditional Food experience |

---

## Images Kept (verified)

### Food (5 dishes)

| Key | ID | Verification |
|-----|-----|--------------|
| `pierogi` | `photo-1764831257619-24aa3930e02d` | Raw handmade pierogi on wooden board |
| `pierogiMaking` | `photo-1766309498484-a781ddb7e74c` | Hands folding pierogi dough |
| `zurek` | *(replaced — see above)* | — |
| `bigos` | *(replaced — see above)* | — |
| `oscypek` | *(replaced — see above)* | — |
| `paczki` | *(replaced — see above)* | — |

### Destinations (6 cities)

| City | Catalog key | ID | Verification |
|------|-------------|-----|--------------|
| Kraków | `krakowRynek` | `photo-1722504413792-b7ddaa94df95` | Main Market Square, St. Mary's Basilica |
| Warsaw | `warsawSkyline` | `photo-1519197924294-4ba991a11128` | Palace of Culture skyline |
| Gdańsk | `gdanskWaterfront` | `photo-1568749402196-dc116bcfca04` | Długi Targ waterfront houses |
| Wrocław | `wroclawMarket` | `photo-1619985726413-812a90b9429f` | Market Square at night |
| Poznań | `poznanMarket` | `photo-1706858587788-374fd249a9ca` | Old Market Square merchant houses |
| Zakopane | `zakopaneGiewont` *(CITY_IMAGES)* | `photo-1585297681097-97293f29475d` | Giewont peak and Tatra range |

### Section coverage

| Section | Keys used | Status |
|---------|-----------|--------|
| Hero | `hero`, seasonal variants | ✓ Kraków Rynek aerial |
| Discovery Journey | `DISCOVERY_STORY_IMAGE_KEYS` (10) | ✓ All distinct, Poland-specific |
| Gallery | 16 items | ✓ Variety; food alts updated |
| Experiences | 8 experiences | ✓ `traditional-food` → `pierogiCooked` |
| AI Planner / Trip Designer | `krakowAerial` hero | ✓ |
| Flight pages | Per-route `imageKey` + `warsawSkyline` hero | ✓ City-matched |
| Destination pages | Hero + attractions via `destination-guides.ts` | ✓ Including `sopotPier`, `oscypek` |
| Food section | `food.ts` keys | ✓ All 5 dishes corrected |

### Other kept landmarks & nature

`krakowAerial`, `krakowStMary`, `krakowWawel`, `krakowOldTown`, `krakowNightlife`, `gdanskHarbour`, `wroclawCathedral`, `zakopaneWooden`, `morskieOko`, `tatraPanorama`, `tatraValley`, `masuriaAerial`, `christmasKrakow`, `malborkCastle`, `wawelCastle`, `warsawLazienki`, `warsawOldTown`, `spaBukovina` — all Poland-tagged, subject-appropriate, no duplicates.

---

## Metadata Improvements

- Added `IMAGE_METADATA` record with Italian `alt`, `subject`, and `location` for food and corrected landmark keys
- Added `getImageAlt(key)` helper for consistent alt text
- Updated `CITY_IMAGES.zakopane` from `zakopaneWooden` → `zakopaneGiewont` (more iconic destination hero)
- Updated gallery alt strings for `pierogi` and `oscypek`
- `experiences.ts`: `traditional-food` image key `pierogi` → `pierogiCooked` (cooked plate vs raw dough)

---

## Files Changed

| File | Change |
|------|--------|
| `src/content/images.ts` | Replacements, `pierogiCooked`, `IMAGE_METADATA`, `getImageAlt()`, zakopane city key |
| `src/content/experiences.ts` | Traditional food experience image key |
| `src/content/gallery.ts` | Alt text polish for pierogi and oscypek |

No component, layout, or animation files modified.

---

## Remaining Limitations

1. **Oscypek:** No Unsplash asset found showing authentic spindle-shaped oscypek with characteristic pattern; best available is Poland food-series smoked cheese. Consider commissioning or licensing a dedicated asset.
2. **Żurek / Bigos:** Bowl/pan food photography without explicit dish labels on Unsplash; selected from Poland-tagged food collections. Subject is plausible but not independently verified by dish name in metadata.
3. **Testimonial avatars:** Reuse destination photos at 200px crop — functional but not portrait photography.
4. **Warsaw attraction repeats:** `destination-guides.ts` reuses `warsawSkyline` and `warsawOldTown` across multiple attractions (pre-existing; out of sprint scope).
5. **External dependency:** All images served from Unsplash CDN; availability and licensing depend on third-party uptime.
6. **No automated visual regression:** Verification was catalog audit + HTTP 200 checks + build; no pixel-level screenshot comparison.

---

## Sprint Task

SPRINT-0001 was delivered via work order (no file in `management/signals/platform/`). No task file to delete.
