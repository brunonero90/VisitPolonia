# Creative Director Report — SPRINT-0034

**Date:** 2026-06-29 14:27  
**Sprint:** SPRINT-0034 — Warsaw Attraction Visual Integrity (BL-052)  
**Platform report:** `management/reports/platform/platform-report-2026-06-29-1424.md`

---

## Verdict

**Approved — highlight**

BL-052 closed. Warsaw is now the reference destination for attraction-card visual integrity on the site.

---

## What was reviewed

| Check | Result |
|-------|--------|
| Unique imagery per Warsaw attraction card (8/8) | Pass |
| POLIN / Praga / Insurrezione copy–image alignment | Pass |
| Hero `warsawSkyline` unchanged | Pass |
| P0 founder gaps (portrait, oscypek) | Still open — out of sprint scope |

---

## Attraction alignment

| Card | Image key | Creative read |
|------|-----------|---------------|
| Città Vecchia | `warsawOldTown` | Correct — ricostruzione post-bellica |
| Palazzo della Cultura | `warsawPalaceOfCulture` | Strong — simbolo sovietico now has its own frame |
| Łazienki Park | `warsawLazienki` | Correct — palazzo sull'acqua |
| Museo POLIN | `warsawPolin` | Strong — architettura premiata, interior/light reads as museum |
| Praga | `warsawPraga` | Strong — street art matches «locali alternativi» |
| Museo dell'Insurrezione | `warsawUprisingMuseum` | Acceptable — edificio museale; not battle-specific but honest |
| Royal Route | `warsawRoyalRoute` (Wilanów) | Acceptable — Wilanów is on the ceremonial axis; alt text is explicit |
| Vista notturna sul fiume | `warsawRiverNight` | Strong — Śląsko-Dąbrowski / Vistola skyline |

**Before:** 8 cards, 3 keys (`warsawSkyline` ×4, `warsawOldTown` ×3, `warsawLazienki` ×2).  
**After:** 8 cards → 8 unique Warsaw-specific keys. No wrong-city reuse.

Italian `IMAGE_METADATA` alt text is present on all six new keys — accessibility and editorial trust maintained.

---

## Luxury & trust impact

- **Luxury perception:** +0.25 on `/destinations/warsaw` — the guide no longer reads as a template with recycled hero shots.
- **Editorial trust:** High — POLIN and Praga cards now support the copy instead of undermining it with generic Old Town imagery.
- **DEF-VIS-005 (Warsaw attraction reuse):** Closed.

---

## Remaining P0 (unchanged)

1. **DEF-VIS-001** — Founder portrait on `/chi-siamo`
2. **DEF-VIS-006** — Oscypek product recognition (`zakopane` card still generic)

## Backlog (other cities — not this sprint)

- Gdańsk: harbour key overuse (SPRINT-0017 condition)
- Wrocław / Poznań: cathedral & market reuse
- Malta Lake: dedicated asset vs `poznanCytadela`

---

## Guidance for Founder

1. **Ship** — Warsaw visual integrity is production-ready.
2. **Next visual sprint:** Gdańsk or Wrocław attraction cards (same BL-052 pattern).
3. **P0 assets:** Prioritise founder portrait and oscypek photography before further content scale.

---

*Processed signal: `management/signals/creative/review.md`*
