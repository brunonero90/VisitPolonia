# Editorial Report — SPRINT-0035 Gdańsk Attraction Visual Integrity (BL-139)

**Date:** 2026-06-29 14:36  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0035 — G17 Gdańsk attraction image keys  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1435.md`  
**Prior editorial:** `editorial-report-2026-06-29-1426.md` (SPRINT-0034 Warsaw BL-052)

---

## Executive summary

**Verdict: APPROVED — PASS**

BL-139/G17 closed: 8 Gdańsk attraction cards now have unique `imageKey` assignments. All new Italian alt text uses Motława/Baltic/port framing — zero «lungomare». Solidarność, Westerplatte, Oliwa, and WW2 museum labels align with attraction copy.

Mirrors SPRINT-0034 Warsaw pattern successfully.

---

## Alt-text Motława/Baltic audit

| Key | Alt text | «lungomare» | Verdict |
|-----|----------|-------------|---------|
| `gdanskDlugiTarg` | Długi Targ — case colorate sul **Motława** | None | ✓ |
| `gdanskHarbour` | Porto storico — gru **Żuraw** | None | ✓ |
| `gdanskSolidarity` | Cantieri — **Solidarność** | None | ✓ |
| `gdanskWesterplatte` | Memoriale sul **Baltico** | None | ✓ |
| `gdanskWW2Museum` | Museo della **Seconda Guerra Mondiale** a Gdańsk | None | ✓ |
| `gdanskOliwa` | Cattedrale di **Oliwa** | None | ✓ |
| `gdanskWaterfront` | Case colorate sul fiume **Motława** | None | ✓ |
| `sopotPier` | **Molo** di Sopot (Baltic pier, not Adriatic) | None | ✓ |

`grep lungomare images.ts` → **0**. Aligns with SPRINT-0017/0028 Gdańsk geographic language standard.

---

## imageKey ↔ Italian copy alignment

| Attraction (IT) | imageKey | Unique | Verdict |
|-----------------|----------|--------|---------|
| Długi Targ | `gdanskDlugiTarg` | ✓ | ✓ |
| Żuraw | `gdanskHarbour` | ✓ | ✓ |
| Centro Solidarność | `gdanskSolidarity` | ✓ | ✓ |
| Sopot | `sopotPier` | ✓ | ✓ |
| Westerplatte | `gdanskWesterplatte` | ✓ | ✓ |
| Oliwa | `gdanskOliwa` | ✓ | ✓ |
| Museo della Seconda Guerra | `gdanskWW2Museum` | ✓ | ✓ |
| Tramonto sul Motława | `gdanskWaterfront` | ✓ | ✓ |

**8/8 unique keys** — `gdanskHarbour` reuse (×5) eliminated.

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Motława/Baltic alt framing | ✓ Approved |
| No lungomare on Gdańsk cards | ✓ Approved |
| Solidarność / Westerplatte / Oliwa / WW2 labels | ✓ Approved |
| BL-139 / G17 closed | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0035.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
