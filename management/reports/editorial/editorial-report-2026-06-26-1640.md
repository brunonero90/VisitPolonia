# Editorial Report — SPRINT-0011 Trip Planner Lead Capture

**Date:** 2026-06-26 16:40  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0011 — Trip Planner Lead Capture  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-26-1632.md`  
**Prior editorial:** `editorial-report-2026-06-26-1558.md` (SPRINT-0010 email honesty)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0011 extends the SPRINT-0010 lead-capture pattern to the trip designer: «Ricevi un riepilogo del piano» with explicit anti–deal-bait copy, demo transparency, and privacy link. Placement after the full demo-disclaimed itinerary is correct — users see «stime indicative» before opting in.

SPRINT-0010 follow-ups closed: newsletter section renamed to `id="newsletter"`; community channel href updated; footer «Guide» now points to `/destinations/krakow` instead of a wrong anchor.

**Carry-forward:** Same P2 as SPRINT-0010 — live copy promises inbox riepilogo but API only subscribes to Brevo with trip attributes until automation is confirmed.

---

## Trip email capture — editorial review

**Location:** `trip-email-capture.tsx` → `/api/trip-email`  
**Placement:** End of `itinerary-result.tsx`, after day-by-day plan and demo note

### Copy audit

| Element | Text | Verdict |
|---------|------|---------|
| Headline | «Ricevi un riepilogo del piano» | ✓ Utility framing |
| Subcopy | «titolo, durata e link alla guida — niente promesse di offerte esclusive» | ✓ Matches budget calculator honesty |
| CTA | «Invia l'itinerario via email» | ✓ Accurate action |
| Demo success | «Richiesta registrata in modalità demo. Con Brevo configurato…» | ✓ Honest |
| Live success | «Controlla la tua inbox per il riepilogo» | ⚠ P2 — see delivery caveat |
| Privacy | `/privacy` + disiscrizione | ✓ |
| Demo badge | When `!LIVE_NEWSLETTER` | ✓ |

### Post-submit CTAs

| CTA | Behaviour | Verdict |
|-----|-----------|---------|
| «Guida alla destinazione» | `/destinations/{slug}` | ✓ |
| «Vedi voli per questa rotta» | Shown when origin parsed from prompt | ✓ Honest — hidden when origin unknown |
| Zakopane → Cracovia hub | `guideSlugToFlightDestination` mapping | ✓ Sensible |

### Context above fold

Itinerary result opens with demo note: «Prezzi, hotel e voli sono stime indicative». Hotel block retains «esempi editoriali, non disponibilità verificata». Email gate does not precede these disclaimers. **Pass.**

---

## SPRINT-0010 follow-up — verification

| Item | Status | Verdict |
|------|--------|---------|
| Newsletter `id="newsletter"` | ✓ `newsletter.tsx` | **Resolved** |
| `trust.ts` community href `#newsletter` | ✓ | **Resolved** |
| No remaining `offerte-voli` anchors | ✓ grep clean | **Resolved** |
| Budget calculator regression | ✓ unchanged pattern | **Pass** |

---

## Navigation P2 fix

| Change | Assessment |
|--------|------------|
| Footer «Guide» → `/destinations/krakow` | Better than `#chi-siamo` mislink; Kraków as default hub is defensible for a Poland site |

**P3 note:** Footer «Guide» still resolves to a single city — consider `/destinations` index or hub page later.

---

## Pattern parity (budget vs trip)

| Criterion | Budget (SPRINT-0010) | Trip (SPRINT-0011) |
|-----------|----------------------|---------------------|
| No exclusive-offer promises | ✓ | ✓ |
| Demo badge + honest demo success | ✓ | ✓ |
| Privacy link | ✓ | ✓ |
| Brevo attributes + mock fallback | ✓ | ✓ |
| Secondary to primary CTAs (voli/guide) | ✓ | ✓ |

Dual lead capture (budget + trip designer) is editorially consistent — CGO milestone without tone drift.

---

## Live-delivery honesty (P2, carried)

Copy: «Ti inviamo titolo, durata e link alla guida». Implementation: Brevo list subscribe with `TRIP_*` attributes only. Same gap as budget email — confirm Brevo automation before `LIVE_NEWSLETTER=true`.

---

## Minor notes (P3, non-blocking)

| Item | Location |
|------|----------|
| Hero H1 «viaggio perfetto» | `trip-designer-hero.tsx` — pre-existing «perfetto» |
| Newsletter success «Perfetto!» | `newsletter.tsx` — unchanged |
| Community channel «rotte convenienti» | `trust.ts` — mild; qualified by «quando disponibili» |

---

## Remaining editorial debt

| Item | Priority |
|------|----------|
| Brevo riepilogo delivery (budget + trip) | **P2** |
| P0 legal review before paid ads | P0 |
| 36 non-enriched `/voli/*` routes | P3 |
| Footer «Guide» → single city | P3 |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Trip email copy honest (no deal bait) | ✓ Approved |
| Demo transparency & privacy | ✓ Approved |
| Newsletter anchor rename | ✓ Approved |
| Itinerary disclaimers before capture | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0011. Lead capture programme is now coherent across both conversion tools. Hold live email until Brevo delivery is verified for both `budget-calculator` and `trip-designer` sources.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
