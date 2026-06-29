# Editorial Report — SPRINT-0010 Lead Capture & Email Honesty

**Date:** 2026-06-26 15:58  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0010 — Lead Capture & Email Honesty  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-26-1551.md`  
**Prior editorial:** `editorial-report-2026-06-26-1425.md` (SPRINT-0009 trust & identity)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0010 aligns lead-capture copy with the honesty standard established in SPRINT-0009. Newsletter and community sections no longer promise weekly deal blasts. The budget calculator email gate uses transparent framing — «Ricevi un riepilogo della stima», explicit «niente promesse di offerte esclusive», demo badge when `!LIVE_NEWSLETTER`, and privacy link. Navbar «Chi siamo» now routes to `/chi-siamo` (SPRINT-0009 P3 closed).

**One operational caveat before enabling live email:** UI copy promises an inbox riepilogo in live mode, but the API only subscribes the contact to Brevo with budget attributes — no transactional send in code. Founder must either wire a Brevo automation or soften live success copy until delivery is confirmed.

---

## Budget calculator email gate — editorial review

**Location:** `budget-calculator.tsx` + `/api/budget-email`

### Copy audit

| Element | Text | Verdict |
|---------|------|---------|
| Headline | «Ricevi un riepilogo della stima» | ✓ Utility, not deal bait |
| Subcopy | «parametri del calcolo e il link alla rotta — niente promesse di offerte esclusive» | ✓ Excellent honesty |
| CTA | «Invia la stima» | ✓ Accurate action label |
| Demo success | «Richiesta registrata in modalità demo…» | ✓ |
| Live success | «Controlla la tua inbox per il riepilogo» | ⚠ See P2 below |
| Privacy | Link to `/privacy` + disiscrizione | ✓ |
| Demo badge | When `!LIVE_NEWSLETTER` | ✓ |

### Placement

Email form appears **after** estimate breakdown and `BUDGET_DISCLAIMER` — user sees numbers and disclaimers before opting in. Voli/guide CTAs remain primary; email is secondary capture. **Pass.**

### Live-delivery honesty (P2)

Copy states «Ti inviamo i parametri del calcolo e il link alla rotta». The Brevo integration stores `BUDGET_*` attributes on list subscribe but does not trigger a transactional email in application code. In live mode, users may expect immediate riepilogo and receive nothing unless a Brevo workflow is configured externally.

**Recommendation:** Before `NEXT_PUBLIC_LIVE_NEWSLETTER=true` in production, confirm Brevo automation sends the riepilogo — or change live copy to «Salviamo la tua stima per inviartela appena il servizio è attivo» until delivery is verified.

---

## Newsletter honesty sweep — verification

| File | Before (prior sprints) | After | Verdict |
|------|------------------------|-------|---------|
| `newsletter.tsx` H2 | Weekly offers framing | «Aggiornamenti su rotte e destinazioni in Polonia» | **Resolved** |
| `newsletter.tsx` body | «ogni settimana le migliori offerte» | «novità editoriali quando disponibili» + «Niente spam» | **Resolved** |
| `newsletter.tsx` CTA | — | «Ricevi aggiornamenti» | ✓ |
| `community-section.tsx` | «Ogni settimana condividiamo offerte» | «seguici quando pubblichiamo nuovi contenuti» | **Resolved** |
| `trust.ts` newsletter channel | «quando disponibili» (SPRINT-0009) | Unchanged, consistent | ✓ |

### Residual micro-copy

| Item | Location | Priority |
|------|----------|----------|
| Success «Perfetto! Controlla la tua inbox…» | `newsletter.tsx` | P3 — «Perfetto» is mild marketing filler; inbox line is standard double-opt-in |
| Section `id="offerte-voli"` | `newsletter.tsx` | P3 — anchor ID still says «offerte» while copy is editorial; `trust.ts` newsletter links here |
| «ogni settimana» | `trust.ts` founder lifestyle line | ✓ Not email cadence — acceptable |

---

## Navbar fix — verification

| File | Change | Verdict |
|------|--------|---------|
| `navbar.tsx` | `#chi-siamo` → `/chi-siamo` | **Resolved** (SPRINT-0009 P3) |
| `navigation.ts` footer azienda | `/chi-siamo` | ✓ |

Note: `navigation.ts` main nav still has `{ href: "#chi-siamo", label: "Guide" }` — likely pre-existing mislabel; out of sprint scope.

---

## Pattern compliance

| Criterion | Status |
|-----------|--------|
| No weekly deals / exclusive offers promises | ✓ |
| Demo mode disclosed on calculator email | ✓ |
| Privacy link on both capture points | ✓ |
| Reused Brevo path, no new provider claims | ✓ |
| Italian copy throughout | ✓ |
| No new trust regressions on metrics/testimonials | ✓ |

---

## Remaining editorial debt

| Item | Priority |
|------|----------|
| Brevo riepilogo delivery vs live copy promise | **P2** (new) |
| P0 legal review before paid ads | P0 (unchanged) |
| 36 non-enriched `/voli/*` routes | P3 |
| Newsletter section `id="offerte-voli"` rename | P3 |
| Budget calculator one-way flight note | P3 |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Email capture copy honest (no deal bait) | ✓ Approved |
| Newsletter & community cadence honesty | ✓ Approved |
| Navbar `/chi-siamo` fix | ✓ Approved |
| Demo mode transparency | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0010. Do not flip live newsletter/budget email without confirming Brevo actually delivers the promised riepilogo — otherwise the site repeats the overclaim pattern this sprint was designed to eliminate.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
