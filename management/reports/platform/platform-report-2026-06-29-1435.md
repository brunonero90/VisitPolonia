# Platform Report — SPRINT-0035 Gdańsk Attraction Visual Integrity

**Date:** 2026-06-29 14:35  
**Sprint:** SPRINT-0035 (BL-139 / G17)  
**Scope:** `images.ts`, `destination-guides.ts` — Gdańsk guide attraction cards only. **82 pages** (unchanged).

---

## Summary

Applied BL-052 Warsaw pattern to **Gdańsk**: 8 attractions had shared only 3 keys (`gdanskHarbour` ×5, `gdanskWaterfront` ×2, `sopotPier` ×1). Added 5 Baltic-specific catalog keys; each attraction now has a unique `imageKey`. All new alts use Motława/Baltic language — zero «lungomare».

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## New catalog keys (5)

| Key | Unsplash ID | Subject |
|-----|-------------|---------|
| `gdanskDlugiTarg` | `photo-1744193482534-03d2f4ea71d8` | Long Market colorful facades |
| `gdanskSolidarity` | `photo-1746128781450-12cd64c2472c` | Gdańsk Shipyard crane |
| `gdanskWesterplatte` | `photo-1558204703-7cfdf6f098fc` | Westerplatte memorial ship |
| `gdanskWW2Museum` | `photo-1517596302880-7788115729e8` | Museum of the Second World War |
| `gdanskOliwa` | `photo-1745533516935-23c51845bff1` | Oliwa district historic Gdańsk |

All keys have `IMAGE_METADATA` with `location: "Gdańsk"` and Motława/Baltic alts.

---

## Attraction imageKey assignments (`GDANSK_GUIDE`)

| Attraction | Before | After |
|------------|--------|-------|
| Długi Targ | `gdanskWaterfront` | `gdanskDlugiTarg` |
| Żuraw | `gdanskHarbour` | `gdanskHarbour` |
| Centro Solidarność | `gdanskHarbour` | `gdanskSolidarity` |
| Sopot | `sopotPier` | `sopotPier` |
| Westerplatte | `gdanskHarbour` | `gdanskWesterplatte` |
| Oliwa | `gdanskHarbour` | `gdanskOliwa` |
| Museo della Seconda Guerra | `gdanskHarbour` | `gdanskWW2Museum` |
| Tramonto sul Motława | `gdanskWaterfront` | `gdanskWaterfront` |

**Result:** 8 attractions → 8 unique keys. Harbour reuse eliminated.

---

## Constraints respected

- No new URLs or blog post #7
- G2 env deferred
- Hero `gdanskWaterfront` unchanged
- `grep lungomare images.ts` → **0**

---

## Deferred

- Wrocław/Poznań attraction reuse (queued)
- Founder portrait / oscypek (P0 assets)
