# Platform Report — SPRINT-0038 Oscypek Visual Trust (DEF-VIS-006)

**Date:** 2026-06-29 15:05  
**Sprint:** SPRINT-0038 (DEF-VIS-006)  
**Scope:** `images.ts`, `gallery.ts` — oscypek catalog asset + metadata. **82 pages** (unchanged).

---

## Summary

Closed **DEF-VIS-006** on platform surfaces: replaced generic cheese-block Unsplash asset with a Poland-tagged market-stall photo showing handmade smoked cheeses. Updated Italian `IMAGE_METADATA` and gallery alt. All oscypek consumers share the single `oscypek` key.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## Asset change

| Key | Before | After |
|-----|--------|-------|
| `oscypek` | `photo-1662116706660-b07e2bd83700` (generic cheese block) | `photo-1782312386589-3a68b20a9ea2` (Anna Krylova — smoked cheeses, Polish market stall) |

**Unsplash slug:** `EHBbCiDS0eA`  
**Location tag:** Kraków, Poland (market stall — regional smoked cheese context)

---

## Surfaces audited (all use `oscypek` key)

| Surface | File | Status |
|---------|------|--------|
| Zakopane food hero | `destination-guides.ts` → `foodImageKey` | ✓ inherits new asset |
| Oscypek al mercato attraction | `destination-guides.ts` | ✓ |
| Homepage food section | `food.ts` | ✓ via `getImageAlt()` |
| Gallery item #16 | `gallery.ts` | ✓ alt updated |
| Traditional-food experience | `experiences.ts` | Unchanged — pierogi/żurek/bigos scope (`pierogiCooked`) |

---

## Metadata

```text
alt: Oscypek affumicato a fuso al mercato — formaggio di pecora delle Tatra
subject: Handmade smoked spindle cheese at Polish market stall
location: Podhale
```

---

## Constraints respected

- No founder portrait work (DEF-VIS-001 out of scope)
- No blog #7, G2 env, or Vienna comparison
- Hero `zakopaneWooden` unchanged

---

## Creative note

Best available Unsplash oscypek-adjacent asset (3 search hits). Creative may still request dedicated Podhale grill/mirtilli shot if product spindle is not legible enough at card sizes.
