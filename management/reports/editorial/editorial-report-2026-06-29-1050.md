# Editorial Report — SPRINT-0015 Confronta Hub

**Date:** 2026-06-29 10:50  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0015 — Confronta Hub  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1043.md`  
**Prior editorial:** `editorial-report-2026-06-29-1028.md` (SPRINT-0014 Budapest comparison)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0015 delivers the `/confronta` hub recommended since SPRINT-0014. Hub copy is short, honest, and on-brand: comparisons help readers choose, not propaganda; every destination has real strengths. Card angles (mare / city break / terme) are distinct and accurately reflect the three child pages.

Navigation consolidation simplifies footer and `/flights` without hiding comparisons — budget calculator keeps hub as primary with optional deep links. Closes SPRINT-0014 P3 hub-index debt.

---

## Hub page — editorial review

**URL:** `/confronta`  
**File:** `src/app/confronta/page.tsx`

### Hero & meta

| Element | Copy | Verdict |
|---------|------|---------|
| H1 | «Confronta la Polonia con altre mete» | ✓ Clear intent |
| Meta description | «Senza propaganda — ogni meta ha punti di forza reali» | ✓ |
| Intro body | «non per venderti la Polonia a tutti i costi» | ✓ Matches comparison series tone |
| Scope line | «quando ha senso pianificare un viaggio polacco» | ✓ Honest VisitPolonia positioning |

### Comparison cards

| Card | Angle on hub | Aligns with child page | Verdict |
|------|--------------|------------------------|---------|
| Polonia vs Croazia | Mare Adriatico e isole vs città storiche e natura baltica | SPRINT-0008 natura/mare section | ✓ |
| Polonia vs Praga | City break compatto vs itinerario multi-città | SPRINT-0012 città section | ✓ |
| Polonia vs Budapest | Terme, Danubio e nightlife vs varietà geografica | SPRINT-0014 natura e terme | ✓ |

Card CTA «Leggi il confronto» — utility tone, not hype. **Pass.**

### Bottom funnel

«Hai scelto la Polonia?» + budget calculator CTA — appropriate post-comparison conversion without dismissing competitors. **Pass.**

---

## Navigation consolidation — review

| Location | Change | Editorial assessment |
|----------|--------|----------------------|
| `footer.tsx` | Single «Confronta destinazioni» → `/confronta` | ✓ Cleaner; hub explains options |
| `flights-page-content.tsx` | Budget + hub link (was 3 comparisons) | ✓ Non-pushy; reduces hub clutter |
| `budget-calculator.tsx` | Hub primary; Croazia/Praga/Budapest as secondary `text-xs` | ✓ Good hierarchy |

Reciprocal links between individual comparison pages unchanged — readers can still cross-navigate after deep reading.

---

## SPRINT-0014 follow-up — closed

| Item | Status |
|------|--------|
| `/confronta` hub index | **Resolved** |
| Comparison cluster discoverability | **Resolved** via single hub entry |

---

## Minor notes (P3, non-blocking)

| Issue | Note |
|-------|------|
| «Non sai quale paese scegliere?» on budget calc | Praga/Budapest are cities — imprecise but acceptable funnel shorthand |
| Child pages lack «Torna a tutti i confronti» link to hub | Optional UX polish |
| Hub does not add new long-form editorial | By design — framing only |

---

## Remaining editorial debt

| Item | Priority |
|------|----------|
| Brevo riepilogo delivery | P2 |
| P0 legal review before paid ads | P0 |
| 36 non-enriched `/voli/*` routes | P3 |
| Hub back-link on child comparison pages | P3 |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Hub intro honest, non-propagandistic | ✓ Approved |
| Card angles distinct and accurate | ✓ Approved |
| Navigation consolidation without hiding comparisons | ✓ Approved |
| Italian SEO metadata | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0015. Comparison cluster is now structurally complete for launch. Fourth comparison pages should route through this hub when added.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
