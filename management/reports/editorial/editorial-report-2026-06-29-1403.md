# Editorial Report — SPRINT-0032 Wave-4 Route Editorial (Final 12)

**Date:** 2026-06-29 14:03  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0032 — Final 12 Bari + Catania route editorials  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1402.md`  
**Prior editorial:** `editorial-report-2026-06-29-1356.md` (SPRINT-0031 wave-3)

---

## Executive summary

**Verdict: APPROVED — PASS**

All 12 final southern Italy blocks meet trust bar. Bari (BRI) and Catania (CTA/Fontanarossa) are correctly differentiated; scalo honesty throughout; Baltic/Motława language on Gdańsk routes; KTW ~1h on both Katowice entries. Origin grep clean.

**48/48 `/voli/*` routes** now have unique editorial copy — **G14 route editorial matrix debt closed.**

---

## Block-by-block review (12 new entries)

### Bari (6)

| Route | Scalo honesty | Special checks | Verdict |
|-------|---------------|----------------|---------|
| `bari-krakow` | BRI scalo vs nord diretti | — | ✓ |
| `bari-warsaw` | BRI, non diretta quotidiana | WAW/WMI, 75 min margin | ✓ |
| `bari-gdansk` | scalo vs Milano/Roma | Motława, Baltic ≠ Puglia, Sopot SKM | ✓ |
| `bari-wroclaw` | BRI scalo | vs Balice crowding | ✓ |
| `bari-poznan` | scalo quasi certo | BRI alta stagione margin | ✓ |
| `bari-katowice` | scalo + KTW | ~1h to Cracovia; tight weekend caveat | ✓ |

### Catania (6)

| Route | Scalo honesty | Special checks | Verdict |
|-------|---------------|----------------|---------|
| `catania-krakow` | CTA scalo | Fontanarossa; PMO compare for W Sicily — contextual ✓ | ✓ |
| `catania-warsaw` | CTA non diretta | Chopin/Modlin; short-weekend hours caveat | ✓ |
| `catania-gdansk` | scalo, long total time | Baltic ≠ Sicilian coast; shorter beach season | ✓ |
| `catania-wroclaw` | Fontanarossa/CTA scalo | vs Balice July crowding | ✓ |
| `catania-poznan` | CTA sparse route | Catania airport congestion summer | ✓ |
| `catania-katowice` | CTA scalo | KTW ~1h; vs KRK price compare | ✓ |

---

## Origin grep audit

| Code | Appears in | Leak check | Verdict |
|------|------------|------------|---------|
| BRI | `bari-*` only (6 routes) | None in catania/milano/napoli/palermo | ✓ |
| CTA | `catania-*` (5 body refs + katowice) | None in bari routes | ✓ |
| PMO | `palermo-*` + contextual on `catania-krakow` | Not used as Catania origin | ✓ |
| Fontanarossa | `catania-krakow`, `catania-wroclaw` subtitles/body | Matches CTA | ✓ |

Zero «lungomare» in file — **Pass**.

---

## Bari vs Catania differentiation

| Dimension | Bari framing | Catania framing | Verdict |
|-----------|--------------|-----------------|---------|
| Geography | Puglia, sud-est, Adriatico pugliese | Etna, costa ionica, Sicilia orientale | ✓ |
| Airport | BRI | CTA / Fontanarossa | ✓ |
| Cross-ref | vs nord Italia diretti | vs PMO if W Sicily; CTA summer delays | ✓ |

---

## Milestone

| Metric | Status |
|--------|--------|
| Enriched routes | **48/48 (100%)** |
| G14 editorial matrix | **Closed** |
| Open Critical copy defects | **0** |

### Minor (P3, non-blocking)

| Item | Note |
|------|------|
| «più amata d'Europa centrale» (`bari-krakow`) | Mild hyperbole |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| 12/12 blocks honest | ✓ Approved |
| BRI/CTA origin audit | ✓ Approved |
| Baltic/Motława on Gdańsk | ✓ Approved |
| Route editorial matrix complete | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0032. All `/voli/*` money pages cleared for promotion. Route editorial phase complete.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
