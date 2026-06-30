# Editorial Report — SPRINT-0039 Blog Post #7 (Weekend Zakopane)

**Date:** 2026-06-29 15:14  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0039 — Blog Post #7 Weekend Zakopane  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1513.md`  
**Prior editorial:** `editorial-report-2026-06-29-1506.md` (SPRINT-0038 DEF-VIS-006 oscypek)

---

## Executive summary

**Verdict: APPROVED — PASS**

SPRINT-0039 closes the month-2 weekend cost cluster with a Tatra mountain guide: honest KTW/KRK access framing (no airport in Zakopane), range-based pricing, and oscypek copy aligned with DEF-VIS-006 and the Zakopane destination guide. Excerpt correctly positions «montagna polacca, non Alpi svizzere».

Production-ready for promotion.

---

## Article review

**URL:** `/blog/weekend-zakopane-2026`  
**Module:** `weekend-zakopane-2026.ts`

### Honesty & pricing

| Criterion | Evidence | Verdict |
|-----------|----------|---------|
| No false precision | «fasce indicative — non preventivi» in intro | ✓ |
| No «sempre €X» | «Non esiste un «sempre €199»» in totale | ✓ |
| Qualified flight prices | €40–80 low season + dicembre/ponti/agosto caveat | ✓ |
| KTW ≠ Zakopane | «non equivale a Zakopane: calcola sempre bus o auto» | ✓ |
| Range totals | €420–650 couple; sci/capodanno/shoulder named | ✓ |
| Calculator disclaimer | «sempre con disclaimer» | ✓ |

### Access & geography (vs destination guide)

| Item | Blog copy | `destination-guides.ts` Zakopane | Verdict |
|------|-----------|----------------------------------|---------|
| No local airport | KTW or KRK + ~2h | `airportNote` same | ✓ |
| Transfer time | ~2h bus/auto | `airportTransfer` same | ✓ |
| KTW vs KRK trade-off | KTW cheaper flights; not doorstep | FAQ «Kraków spesso più comodo» | ✓ Honest both ways |
| Morskie Oko | Half-day trek; Palenica Białczańska | Guide 2h A/R walk | ✓ |
| Poronin / Białka budget tip | ✓ | Neighborhood strategy | ✓ |

### Mountain content

| Element | Verdict |
|---------|---------|
| Kasprowy Wierch funivia (PKL) | ✓ €25–35 band + winter gear note |
| Terme Bukovina / Chochołowskie | ✓ €25–45; matches guide spa list |
| Krupówki + Willa Koliba | ✓ |
| Sci alta stagione (dic–mar) | ✓ |
| Shoulder trekking (mag/set) | ✓ |

### DEF-VIS-006 / oscypek alignment

| Surface | Copy | Verdict |
|---------|------|---------|
| Blog cibo section | «oscypek — formaggio di pecora affumicato a fuso» + mirtilli | ✓ Matches DEF-VIS-006 alt |
| Zakopane guide food | «Formaggio affumicato» + grigliato mirtilli | ✓ |
| Attraction «Oscypek al mercato» | Krupówki, allevatori | ✓ Consistent |
| `foodImageKey: oscypek` | Blog prose references market + grill | ✓ Copy–image arc closed |

### Weekend cluster

| Post | Hub slug | Verdict |
|------|----------|---------|
| Kraków | `weekend-krakow-2026` | ✓ related |
| Varsavia | `weekend-varsavia-2026` | ✓ related |
| Danzica | `weekend-danzica-2026` | ✓ related |
| Zakopane | `weekend-zakopane-2026` | ✓ **4/4 cluster complete** |

`BLOG_WEEKEND_COST_SLUGS` now 4 entries — hub hierarchy (SPRINT-0033) satisfied.

### Funnel

| Link | Label | Verdict |
|------|-------|---------|
| Milano + Roma → Katowice | Inline + related | ✓ |
| Zakopane guide | Inline + related | ✓ |
| Budget calculator | Inline + CTA | ✓ |
| Trip designer | related | ✓ |

### Minor (P3, non-blocking)

| Item | Note |
|------|------|
| No inline Roma/Kraków route | KTW-focused; guide FAQ notes KRK convenience — acceptable; KRK mentioned in prose |
| Mountain totals above city weekends | Expected; qualified by season and sci/spa choices |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| No false cheap-weekend promises | ✓ Approved |
| KTW/KRK access matches destination guide | ✓ Approved |
| Cost bands credible with qualifiers | ✓ Approved |
| DEF-VIS-006 oscypek copy alignment | ✓ Approved |
| Weekend cost cluster (4 posts) | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0039. Safe for founder promotion.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
