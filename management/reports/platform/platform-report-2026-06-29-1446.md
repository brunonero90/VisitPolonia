# Platform Report — SPRINT-0036 Wrocław Attraction Visual Integrity

**Date:** 2026-06-29 14:46  
**Sprint:** SPRINT-0036 (DEF-VIS-004)  
**Scope:** `images.ts`, `destination-guides.ts` — Wrocław guide attraction cards only. **82 pages** (unchanged).

---

## Summary

Closed **DEF-VIS-004**: Wrocław guide had 8 attractions sharing only 3 keys (`wroclawCathedral` ×5, `wroclawMarket` ×2, `wroclawCentennialHall` ×1). Added 5 Wrocław-specific catalog keys; each attraction now has a unique `imageKey`.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## New catalog keys (5)

| Key | Unsplash ID | Subject |
|-----|-------------|---------|
| `wroclawGnomes` | `photo-1719437308587-0e1b26a0b66b` | Wrocław street / krasnale context |
| `wroclawGrunwaldBridge` | `photo-1626826023333-bb7df9facc2b` | Odra river architecture |
| `wroclawMarketHall` | `photo-1760608764361-b8fea3886961` | Covered market stained glass |
| `wroclawHydropolis` | `photo-1673551799281-3a08f4dba4f5` | Modern Wrocław museum building |
| `wroclawJatki` | `photo-1563177978-4c5ffc081b2a` | Colorful old-town houses |

All keys have `IMAGE_METADATA` with `location: "Wrocław"`.

---

## Attraction imageKey assignments (`WROCLAW_GUIDE`)

| Attraction | Before | After |
|------------|--------|-------|
| Rynek | `wroclawMarket` | `wroclawMarket` |
| Ostrów Tumski | `wroclawCathedral` | `wroclawCathedral` |
| Hala Stulecia | `wroclawCentennialHall` | `wroclawCentennialHall` |
| Caccia ai gnomi | `wroclawCathedral` | `wroclawGnomes` |
| Ponte Grunwaldzki | `wroclawMarket` | `wroclawGrunwaldBridge` |
| Mercato coperto | `wroclawCathedral` | `wroclawMarketHall` |
| Hydropolis | `wroclawCathedral` | `wroclawHydropolis` |
| Vicoli del centro | `wroclawCathedral` | `wroclawJatki` |

**Result:** 8 attractions → 8 unique keys. Cathedral/market reuse eliminated.

---

## Constraints respected

- No new URLs or blog post #7
- G2 env deferred
- Hero `wroclawMarket` unchanged

---

## Deferred

- Poznań attraction reuse (queued)
- Founder portrait / oscypek (P0 assets)
