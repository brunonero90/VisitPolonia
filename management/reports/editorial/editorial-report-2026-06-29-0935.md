# Editorial Report — SPRINT-0013 Funnel Reliability & CI Smoke

**Date:** 2026-06-29 09:35  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0013 — Funnel Reliability & CI Smoke  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-0928.md`  
**Prior editorial:** `editorial-report-2026-06-26-2110.md` (SPRINT-0012 Praga comparison)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0013 is primarily engineering (smoke script, runbook). The only editorial surface is two comparison cross-links on `/flights`, added below the route grid and `PRICE_DISCLAIMER`. Copy is minimal, neutral, and non-pushy — label-only links matching comparison page titles, separated by middots alongside the existing budget tool link.

This partially closes SPRINT-0012 P3 discoverability for the flights hub. No new prose, no deal bait, no affiliate density increase.

---

## `/flights` comparison cross-links — review

**Location:** `flights-page-content.tsx` — footer of route grid section

### Copy audit

| Element | Text | Verdict |
|---------|------|---------|
| Budget link | «Stima il budget del viaggio in Polonia» | ✓ Unchanged, utility tone |
| Croazia link | «Polonia vs Croazia» | ✓ Descriptive, matches H1 |
| Praga link | «Polonia vs Praga» | ✓ Descriptive, matches H1 |
| Framing | No wrapper sentence or CTA hype | ✓ Non-pushy |
| Styling | `text-sm text-muted-foreground`, middot separators | ✓ Subtle, secondary |

### Placement

Links sit **after** route cards and price disclaimer — users see flight data and honesty copy before optional decision aids. Consistent with SPRINT-0005 principle of keeping affiliate/commercial adjacency low on hub pages. **Pass.**

### Tone parity

Matches comparison cluster editorial standard: factual cross-references, not «scegli ORA» marketing. No contradiction with honest comparison pages reviewed in SPRINT-0008 and SPRINT-0012.

---

## Engineering scope (no editorial impact)

| Deliverable | Editorial note |
|-------------|----------------|
| `scripts/smoke.mjs` | No user-facing copy |
| `management/runbooks/runtime-smoke.md` | Internal tooling |
| Smoke URL list includes comparison + trust pages | Regression guard only |

---

## SPRINT-0012 follow-up — partial resolution

| Item | Status |
|------|--------|
| Praga comparison linked from `/flights` | **Resolved** |
| Croazia + Praga both on flights hub | **Resolved** |
| Budget calculator still Croazia-only link | P3 — unchanged |
| Footer «Confronta destinazioni» → Croazia only | P3 — unchanged |
| `/confronta` hub index | P3 — deferred |

---

## Remaining editorial debt (unchanged)

| Item | Priority |
|------|----------|
| Brevo riepilogo delivery (budget + trip) | P2 |
| P0 legal review before paid ads | P0 |
| 36 non-enriched `/voli/*` routes | P3 |
| Comparison discoverability on budget calc + footer | P3 |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Flights hub links neutral and non-pushy | ✓ Approved |
| No new misleading copy introduced | ✓ Approved |
| Placement respects hub disclaimer hierarchy | ✓ Approved |
| No editorial regressions | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0013. Engineering sprint adds funnel reliability without trust debt. Optional micro-copy later: single line «Non sai quale meta scegliere?» above the link row — not required; current label-only approach is cleaner.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
