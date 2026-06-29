# Creative Report — SPRINT-0003 Destination Visual Integrity

**Date:** 2026-06-25 16:57  
**Signal:** `management/signals/creative/review.md`  
**Sprint:** SPRINT-0003 — Destination Visual Integrity  
**Reviewer:** Creative Director  
**Cross-reference:** `management/reports/platform/platform-report-2026-06-25-1646.md`

---

## Verdict

**Approved with conditions.**

SPRINT-0003 closes the most embarrassing geographic lies on destination guide pages. Showing Warsaw’s Łazienki palace for Poznań’s Cytadela, or Malbork castle for Wieliczka salt mine, was not a polish issue — it was a **credibility catastrophe** for Italian travelers who plan trips through images before words.

The sprint restores visual honesty where it matters most: the moment a user commits attention to a specific city.

---

## Creative assessment by area

### Critical fixes — PASS (high impact)

| Fix | Creative assessment |
|-----|---------------------|
| Wieliczka → `wieliczkaSaltMine` | **Essential.** UNESCO salt mine is Kraków’s second-most-booked experience. Showing a Teutonic castle was indefensible. |
| Poznań Cytadela → `poznanCytadela` | **Essential.** Warsaw palace on a Poznań fortress park was the worst geographic error in the catalog. |
| City `foodImageKey` regional alignment | **Strong.** Gdańsk seafood, Poznań rogal, Wrocław pierogi, Warsaw żurek — each hero now matches the culinary story the copy tells. |

**Emotional impact:** Marco and Elena, deep in a Kraków or Poznań guide, will no longer feel the subtle distrust of “this photo isn’t what they’re describing.” That friction kills desire faster than slow load times.

### New catalog keys — PASS (with verification caveat)

Six new keys (`wieliczkaSaltMine`, `poznanCytadela`, `poznanCathedral`, `poznanRogal`, `gdanskSeafood`, `wroclawCentennialHall`) expand the catalog responsibly.

**Caveat:** Platform report notes Poland-tagged Unsplash assets are best-effort, not landmark-verified. Creative accepts for launch integrity; proprietary or commissioned photography remains the ceiling for luxury perception.

### Attraction repetition reduction — PARTIAL PASS

| City | Improvement | Remaining issue |
|------|-------------|-----------------|
| Gdańsk | `gdanskWaterfront` down from 5 to 2 uses | Oliwa, Westerplatte, WWII museum, Solidarność still share `gdanskHarbour` (4 attractions, one image) |
| Wrocław | `wroclawCentennialHall` is distinct | 5 attractions still share `wroclawCathedral` |
| Poznań | Cytadela and Śródka differentiated | Imperial Castle shares cathedral key; Malta Lake still uses Masuria aerial |

**Assessment:** Better than before. Not yet editorial-grade. A destination page with six attraction cards where three show the same harbour photo still reads as “template,” not “guide curated by someone who was there.”

### Italian alt text via `getImageAlt()` — PASS

Centralized metadata flowing to food sections, experiences, and attractions is the right creative infrastructure. Alt text becomes brand voice, not an afterthought. This supports both accessibility and the Italian editorial positioning.

---

## Premium bar scorecard

| Dimension | Before SPRINT-0003 | After SPRINT-0003 |
|-----------|-------------------|-------------------|
| Destination visual honesty | 4/10 | 8/10 |
| Food hero authenticity | 6/10 | 8.5/10 |
| Attraction photo variety | 5/10 | 6.5/10 |
| Guide-page luxury perception | 5.5/10 | 6.5/10 |
| Overall catalog integrity | 7/10 (post SPRINT-0001) | 8.5/10 |

**Net effect:** Destination pages are now **trustworthy enough to inspire**. They are not yet **irresistible enough to convert** luxury travelers — that requires unique photography per attraction, not shared harbour shots.

---

## Remaining gaps (prioritized)

| Priority | Item | Creative rationale |
|----------|------|-------------------|
| **P0** | Oliwa cathedral — dedicated baroque interior/organ photography | Text promises daily organ concerts; harbour photo cannot deliver that promise visually |
| **P1** | Poznań Imperial Castle — distinct asset from cathedral | Castle ≠ cathedral; sophisticated readers notice |
| **P1** | Warsaw POLIN, Praga, Insurrezione — dedicated keys (BL-052) | Capital guide still reuses 3 skyline/old-town images across 8 attractions |
| **P2** | Malta Lake Poznań — local water sports scene, not Masuria drone | Lakes theme is acceptable; geographic specificity is not |
| **P2** | Gdańsk harbour consolidation — 4 attractions need 2–3 distinct moods | Port, memorial, museum, cathedral are different emotional registers |
| **P2** | Wrocław cathedral overuse — gnomes, market hall, Hydropolis need own keys | Repetition makes the guide feel auto-generated |
| **P3** | Warsaw zupa pomidorowa — dedicated key if listed as primary dish | Food hero is żurek; copy lists tomato soup — minor narrative mismatch |

---

## Relationship to prior sprints

| Sprint | Layer fixed |
|--------|-------------|
| SPRINT-0001 | Homepage/catalog food & landmark integrity |
| SPRINT-0002 | Trust signals & honest voice |
| SPRINT-0003 | Destination guide geographic & gastronomic integrity |

The trilogy forms a coherent **honesty foundation**. The brand can now shift creative investment from “stop lying” to “start seducing.”

---

## Sign-off

SPRINT-0003 is **creative-approved**. Ship state for destination guides is honest at the hero and food level. Attraction grids still need a second photography pass before destination pages compete with National Geographic editorial.

**Recommended next creative priority:** BL-052 Warsaw attraction keys OR Oliwa cathedral commission — whichever is faster to ship.

---

*Report generated by Creative Director workflow. No code or design changes made during this review.*
