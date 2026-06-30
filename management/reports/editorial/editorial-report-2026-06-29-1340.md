# Editorial Report — SPRINT-0029 Wave-2 Route Editorial Depth

**Date:** 2026-06-29 13:40  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0029 — 12 wave-2 route editorial entries  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1339.md`  
**Prior editorial:** `editorial-report-2026-06-29-1333.md` (SPRINT-0028 Danzica weekend)

---

## Executive summary

**Verdict: CONDITIONAL PASS**

11/12 new `route-editorial.ts` blocks meet trust bar: Palermo scalo honesty, Chopin/Modlin and KTW/KRK framing, Baltic/Motława language (zero «lungomare»). **One copy defect** blocks full sign-off: `napoli-wroclaw` references **PMO** (Palermo) instead of Napoli/Capodichino.

**Palermo routes (5): cleared for G2 paid tests** after this review. Fix `napoli-wroclaw` before Napoli-route promotion.

---

## Block-by-block review (12 new entries)

### Palermo (5) — G2 paid-test clearance

| Route | Scalo honesty | Airport/destination honesty | Verdict |
|-------|---------------|----------------------------|---------|
| `palermo-warsaw` | «non diretto quotidiano», scalo norm | WAW/WMI named | ✓ |
| `palermo-gdansk` | scalo vs Milano diretti | Motława, baltica, no Adriatico; Sopot optional | ✓ |
| `palermo-wroclaw` | PMO + hub scalo, «raro diretto» | Alternative to KRK — fair | ✓ |
| `palermo-poznan` | «non tra le più servite», scalo | 75 min terminal warning | ✓ |
| `palermo-katowice` | scalo | KTW area Cracovia ~1h transfer; vs KRK compare | ✓ |

### Bologna (2)

| Route | Key checks | Verdict |
|-------|------------|---------|
| `bologna-warsaw` | Chopin vs Modlin navetta | ✓ |
| `bologna-gdansk` | Motława, Sopot giornata, mag/set shoulder | ✓ |

### Venezia (2)

| Route | Key checks | Verdict |
|-------|------------|---------|
| `venezia-warsaw` | Chopin/Modlin verify | ✓ |
| `venezia-gdansk` | Motława, «non spiaggia tropicale», Sopot giornata | ✓ |

### Napoli (3)

| Route | Key checks | Verdict |
|-------|------------|---------|
| `napoli-wroclaw` | **«coincidenza comoda da PMO»** — PMO is Palermo, not Napoli | ✗ **DEF-E008** |
| `napoli-poznan` | Limited route, Capodichino congestion | ✓ |
| `napoli-katowice` | KTW/KRK, scalo, transfer cost | ✓ |

---

## Signal checklist

| Item | Result |
|------|--------|
| Propaganda / false direct claims | **Pass** on 11/12; Palermo blocks explicit |
| Palermo scalo framing | **Pass** — all 5 Palermo entries |
| Chopin/Modlin honesty | **Pass** on Warsaw routes |
| KTW/KRK honesty | **Pass** on Katowice routes |
| Baltic / no lungomare | **Pass** — grep `lungomare` on file: 0 |
| G2 Palermo paid tests | **Cleared** (5 Palermo blocks) |

---

## Defect

| ID | Route | Issue | Fix |
|----|-------|-------|-----|
| **DEF-E008** | `napoli-wroclaw` | «da PMO» — PMO = Palermo Falcone-Borsellino | Replace with «da Napoli» or «da Capodichino» |

Likely paste error from Palermo wave. Trust risk similar to pre–DEF-001 airport confusion.

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Palermo 5/5 blocks | ✓ Approved for G2 paid tests |
| Bologna + Venezia 4/4 | ✓ Approved |
| Napoli 2/3 | ✗ Fix DEF-E008 on `napoli-wroclaw` |
| 24/48 route depth milestone | Editorial quality acceptable at 50% |

**Editorial recommendation:** Merge SPRINT-0029 after **one-line fix** to `napoli-wroclaw` (`PMO` → `Napoli`). Palermo routes may proceed to paid tests independently.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
