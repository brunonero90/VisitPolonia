# Visual Integrity Report

**Date:** 2026-06-29  
**Sprint:** SPRINT-0016 — Excellence Audit  
**Auditor:** Creative Director  
**Scope:** Manual image/content audit per `management/signals/creative/excellence-audit.md`  
**Cross-reference:** `management/reports/platform/platform-report-2026-06-29-1100.md` · `management/reports/qa/qa-defect-report-2026-06-29.md`

---

## Executive summary

| Severity | Open | Fixed (prior sprints) |
|----------|------|------------------------|
| **Critical** | **1** | 2 (Wieliczka, Poznań Cytadela) |
| **Major** | **5** | — |
| **Minor** | **7** | — |

**Overall:** No new catastrophic geographic lies (wrong city entirely). Destination heroes are correct. The remaining risk is **attraction-card image reuse** — especially Gdańsk, Wrocław, and Warsaw — which reads as template cheapness at luxury scale. Two standing **P0** gaps: founder portrait and oscypek photography.

Platform trust automation (links, routes, affiliates) does **not** cover visual integrity. This report is the manual gate.

---

## Audit checklist

| Item | Status | Notes |
|------|--------|-------|
| Destination heroes match city | ✅ Pass | All 6 cities use correct `CITY_IMAGES` keys |
| Food images match dish/region | ⚠️ Partial | 5/5 homepage food items keyed correctly; **oscypek** still fails product recognition |
| Attraction images match named POI | ⚠️ Partial | Kraków & Zakopane strong; Gdańsk/Wrocław/Warsaw heavy reuse |
| No confusing duplicate imagery | ❌ Fail | Same harbour/cathedral/skyline across unrelated POIs |
| Comparison pages — visual parity | ⚠️ Partial | Typography/hero consistent; **no photography** on comparison cluster |
| `/chi-siamo` founder portrait | ❌ Fail | Text-only; no portrait or film — ongoing P0 |
| Typography / spacing / color sample | ✅ Pass | Charcoal, cream, gold, Playfair + Inter consistent across `/`, `/destinations/*`, `/confronta`, `/flights`, `/chi-siamo` |

---

## Critical defects

### DEF-VIS-001 — No founder portrait on `/chi-siamo`

| Field | Value |
|-------|-------|
| **Severity** | Critical |
| **Status** | Open (ongoing P0 since SPRINT-0009) |
| **Location** | `src/app/chi-siamo/page.tsx` |
| **Issue** | Page promises «un italiano che vive in Polonia» and rejects fake team stock — but shows **no face, no film, no authentic imagery**. Text-only founder story undermines the trust milestone. |
| **Impact** | Italian luxury travellers expect a human anchor. Absence reads as continued anonymity despite honest copy. |
| **Recommendation** | Commission portrait or 60–90s founder film still; place above «Chi scrive» section. |

---

## Major defects

### DEF-VIS-002 — Malta Lake shows Masuria aerial imagery

| Field | Value |
|-------|-------|
| **Severity** | Major |
| **Status** | Open |
| **Location** | `destination-guides.ts` — Poznań attractions |
| **Issue** | «Malta Lake» (urban lake in Poznań) uses `masuriaAerial` — lakes region 300+ km away. |
| **Impact** | Geographic lie. User who visits Malta Lake will notice mismatch. |
| **Recommendation** | Add `poznanMaltaLake` key or reuse neutral Poznań park imagery. |

### DEF-VIS-003 — Gdańsk harbour image reused for four distinct POIs

| Field | Value |
|-------|-------|
| **Severity** | Major |
| **Status** | Open |
| **Location** | `destination-guides.ts` — Gdańsk attractions |
| **Issue** | `gdanskHarbour` shared by: Centro Solidarność, Westerplatte, Oliwa Cathedral, Museo Seconda Guerra. |
| **Impact** | Template perception; Westerplatte and Oliwa are not harbour crane views. |
| **Recommendation** | Dedicated keys for shipyard memorial, Oliwa organ cathedral, WWII museum exterior. |

### DEF-VIS-004 — Wrocław cathedral image reused for five attractions

| Field | Value |
|-------|-------|
| **Severity** | Major |
| **Status** | Open |
| **Location** | `destination-guides.ts` — Wrocław attractions |
| **Issue** | `wroclawCathedral` used for: Ostrów Tumski (correct), Caccia ai gnomi, Mercato coperto, Hydropolis, Vicoli del centro. |
| **Impact** | Five cards, one cathedral — obvious reuse grid on a premium guide page. |
| **Recommendation** | Gnome statue, Hala Targowa interior, Hydropolis exterior keys. |

### DEF-VIS-005 — Warsaw guide attraction image pooling

| Field | Value |
|-------|-------|
| **Severity** | Major |
| **Status** | Open (known since SPRINT-0003) |
| **Location** | `destination-guides.ts` — Warsaw attractions |
| **Issue** | 8 attractions share only 3 images: `warsawSkyline` (×4), `warsawOldTown` (×3), `warsawLazienki` (×2). POLIN, Praga, Insurrezione lack dedicated visuals. |
| **Impact** | Capital guide — highest traffic — still feels like a template. |
| **Recommendation** | BL-052: POLIN building, Praga street art, Insurrezione museum keys. |

### DEF-VIS-006 — Oscypek photography fails product recognition

| Field | Value |
|-------|-------|
| **Severity** | Major |
| **Status** | Open (ongoing P0 since SPRINT-0001) |
| **Location** | `images.ts` · `food.ts` · Zakopane guide · gallery |
| **Issue** | `oscypek` key (`photo-1662116706660`) lacks spindle shape, grill marks, cranberry pairing — reads as generic mountain cheese. |
| **Impact** | Italian food-focused travellers judge authenticity through gastronomy imagery. |
| **Recommendation** | Commission true oscypek product shot (Podhale market or grill scene). |

---

## Minor defects

### DEF-VIS-007 — Kazimierz uses generic `krakowOldTown`

Jewish quarter card shows generic old-town lanes, not Kazimierz synagogues or Plac Nowy.

### DEF-VIS-008 — Imperial Castle uses `poznanCathedral`

Castle and cathedral are different buildings on different sites.

### DEF-VIS-009 — Śródka mural uses `poznanCytadela`

Murale trompe-l'œil deserves its own street-scene asset.

### DEF-VIS-010 — Poznań market/Cytadela pooling

`poznanMarket` ×4, `poznanCytadela` ×2 — acceptable but contributes to grid sameness.

### DEF-VIS-011 — Zakopane `zakopaneWooden` ×2

Krupówki and Willa Koliba share wooden-architecture image.

### DEF-VIS-012 — Comparison cluster has no photography

`/confronta` hub and three comparison pages are text + icons only. Editorial quality is high; visual warmth is absent vs destination guides.

### DEF-VIS-013 — Kraków hero duplicates first attraction

Hero `krakowRynek` = Rynek Główny card `krakowRynek`. Same city/POI — low severity but redundant above the fold.

---

## Passed areas

### Destination heroes (6/6)

| City | Key | Verdict |
|------|-----|---------|
| Kraków | `krakowRynek` | ✅ |
| Varsavia | `warsawSkyline` | ✅ |
| Gdańsk | `gdanskWaterfront` | ✅ |
| Wrocław | `wroclawMarket` | ✅ |
| Poznań | `poznanMarket` | ✅ |
| Zakopane | `zakopaneGiewont` | ✅ |

### Food imagery (homepage + per-city guides)

| Asset | Key | Verdict |
|-------|-----|---------|
| Pierogi | `pierogi` | ✅ |
| Żurek | `zurek` | ✅ |
| Bigos | `bigos` | ✅ |
| Pączki | `paczki` | ✅ |
| Gdańsk seafood section | `gdanskSeafood` | ✅ |
| Poznań rogal section | `poznanRogal` | ✅ |
| Oscypek | `oscypek` | ❌ Major (above) |

### Landmark fixes holding (prior sprints)

| POI | Key | Status |
|-----|-----|--------|
| Wieliczka salt mine | `wieliczkaSaltMine` | ✅ Fixed SPRINT-0003 |
| Poznań Cytadela | `poznanCytadela` | ✅ Fixed SPRINT-0003 |
| Sopot pier | `sopotPier` | ✅ Correct for Sopot attraction |
| Hala Stulecia | `wroclawCentennialHall` | ✅ Correct |

### Route pages (48 `/voli/*`)

Each route uses destination `imageKey` from catalog — geographic integrity preserved. No cross-city hero mismatches detected.

### Gallery & discovery stories

No cross-city confusion. Emotional journey uses distinct keys per story slide.

### Design system sample

Charcoal heroes, cream body, gold accents, `font-heading` (Playfair) + Inter body — consistent across homepage, destinations, confronta hub, flights, chi-siamo. Spacing and `Container` width feel coherent.

---

## Defect backlog priority

| Priority | Defect | Effort |
|----------|--------|--------|
| **P0** | DEF-VIS-001 Founder portrait | Creative shoot |
| **P0** | DEF-VIS-006 Oscypek photography | Creative shoot |
| **P1** | DEF-VIS-002 Malta Lake | Single asset |
| **P1** | DEF-VIS-003 Gdańsk harbour reuse | 3 assets |
| **P1** | DEF-VIS-004 Wrocław cathedral reuse | 3–4 assets |
| **P1** | DEF-VIS-005 Warsaw attraction pool | 3 assets |
| **P2** | DEF-VIS-012 Comparison photography | 3 hero images or one hub mood plate |
| **P3** | Minor defects 007–011, 013 | As budget allows |

---

## Sign-off

Visual integrity is **stable but not luxury-ready**. Critical geographic catastrophes from early sprints are fixed. The site will not embarrass itself with Malbork-for-Wieliczka-level lies today. Remaining defects are **reuse density** and **two P0 asset gaps** — not broken links or wrong affiliate cities (platform scope).

Recommend next creative sprint: **founder portrait + oscypek** before any further content scale.

---

*Report generated by Creative Director workflow. No code or design changes made during this audit.*
