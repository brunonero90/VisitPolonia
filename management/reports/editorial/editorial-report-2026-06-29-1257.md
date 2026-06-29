# Editorial Report — SPRINT-0025 Founder Activation Toolkit

**Date:** 2026-06-29 12:57  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0025 — Founder env checker + activation runbook  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1252.md`  
**Prior editorial:** `editorial-report-2026-06-29-1248.md` (SPRINT-0024 FAQ schema)

---

## Executive summary

**Verdict: APPROVED — PASS**

SPRINT-0025 ships internal founder tooling only — no user-facing copy changes. `founder-activation.md` Brevo and legal sections align with SPRINT-0009+ honesty bar and correctly gate `LIVE_NEWSLETTER` behind tested automations.

**Pre-live gate (unchanged P2):** Editorial must sign off on Brevo welcome/riepilogo templates before founder flips live mode — templates do not exist in-repo yet.

---

## Runbook review — Brevo section

**File:** `management/runbooks/founder-activation.md` §2

| Check | Runbook language | Site copy alignment (SPRINT-0010) | Verdict |
|-------|------------------|-----------------------------------|---------|
| No fake weekly deals | «welcome / waitlist copy (honest — no fake weekly deals)» | Homepage: «novità editoriali quando disponibili» | ✓ |
| Riepilogo automations | Budget + trip segments before live flip | Budget/trip: «Controlla la tua inbox per il riepilogo» | ✓ |
| LIVE_NEWSLETTER gate | «Only after automations verified» | Demo badge hidden when live | ✓ |
| Test before prod | Local + production subscribe checklist | Demo mode transparency preserved | ✓ |

Runbook correctly sequences: API keys → contact capture test → **automations** → then `NEXT_PUBLIC_LIVE_NEWSLETTER=true`. This closes the DEF-E007 risk path identified in SPRINT-0016 integrity audit.

---

## Legal section (§5)

| Item | Verdict |
|------|---------|
| Privacy / terms counsel before paid ads | ✓ Matches P0 carry-over |
| Cookie + GDPR aligned with GA4 + Brevo | ✓ Appropriate |
| «No paid acquisition until legal sign-off» | ✓ Consistent with editorial policy |

---

## Brevo templates — editorial action required (pre-live)

Templates live in Brevo (founder-configured), not in `src/`. **Editorial draft + sign-off still required** before `LIVE_NEWSLETTER=true`:

| Segment | `SOURCE` | Template must… |
|---------|----------|----------------|
| Budget calculator | `budget-calculator` | Deliver honest riepilogo stima (indicative bands + disclaimer); no «offerta esclusiva» |
| Trip designer | `trip-designer` | Summarise itinerary as demo-disclaimed stime; match on-page tone |
| Homepage newsletter | `homepage` | Welcome/waitlist aligned with «aggiornamenti… quando disponibili»; no weekly-deal cadence promises |
| Double opt-in | All | Confirm subscription without hype; link to privacy |

**Recommendation:** Founder drafts in Brevo → Editorial reviews → test send → then flip live flag per runbook step 6.

---

## Engineering scope (no editorial impact)

| Deliverable | Note |
|-------------|------|
| `scripts/check-founder-env.mjs` | Internal; prints var names only |
| `management/dashboard/status.md` | Runbook links |
| `npm run check:founder-env` | Pre-deploy gate |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Runbook Brevo honesty bar | ✓ Approved |
| LIVE_NEWSLETTER gated on automations | ✓ Approved |
| Legal before paid ads | ✓ Approved |
| Brevo templates in-repo | N/A — editorial draft pending (P2 gate) |

**Editorial recommendation:** Merge SPRINT-0025. Do **not** enable `LIVE_NEWSLETTER` until Brevo automations are editorially approved and test-delivered.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
