# Platform Report — SPRINT-0018 Trust Polish (Final Pass)

**Date:** 2026-06-29 11:27  
**Sprint:** SPRINT-0018 (P1 — Creative conditions)  
**Scope:** Gdańsk alt-text + homepage minor Italian labels. No new pages.

---

## Summary

Closed remaining Creative conditions from SPRINT-0017: Gdańsk image alts and seasonal copy now use Motława/riverfront language. Homepage `why-poland` English labels removed.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · no «lungomare» in `images.ts` / `seasonal.ts`

---

## Fixes

| Item | Change |
|------|--------|
| `images.ts` `gdanskWaterfront` + `CITY_IMAGES.gdansk` | Motława riverfront alt (not lungomare) |
| `seasonal.ts` Gdańsk variant | «mercato sul Motława e facciate colorate» |
| `why-poland.tsx` | «Family friendly» → «Per famiglie» |
| `why-poland.tsx` | «Natura incontaminata» → «Natura accessibile» |

---

## Grep guard

`images.ts` + `seasonal.ts`: zero «lungomare» (Croazia comparison retains correct Adriatic usage)

---

## Constraints honored

- Copy/alt-text only
- No routing or affiliate changes
- Malta Lake dedicated asset deferred
