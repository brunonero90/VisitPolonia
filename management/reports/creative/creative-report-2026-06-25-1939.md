# Creative Report — SPRINT-0004 Growth Infrastructure

**Date:** 2026-06-25 19:39  
**Signal:** `management/signals/creative/review.md`  
**Sprint:** SPRINT-0004 — Growth Infrastructure  
**Reviewer:** Creative Director  
**Cross-reference:** `management/reports/platform/platform-report-2026-06-25-1708.md`

---

## Verdict

**Approved with conditions.**

SPRINT-0004 introduces revenue without breaking the visual system built across SPRINT-0001–0003. Route landing pages inherit the established flight language — charcoal hero, cream body, gold CTAs, destination photography — and the affiliate disclaimer is honest without being obtrusive.

The creative cost is **commercial density**: homepage route cards now carry three actions each. Acceptable for a growth sprint. Monitor before scaling to 36 routes.

---

## Creative assessment by area

### Route landing pages (12) — PASS

| Element | Assessment |
|---------|------------|
| Visual language | **Consistent.** Matches `/flights` hero pattern, card borders, gold accents. No jarring new UI dialect. |
| Destination photography | **Correct.** Uses per-route `imageKey` from catalog — geographic integrity from prior sprints preserved. |
| Demo badge on hero | **Honest.** Amber on dark hero is legible; still signals pre-live state to luxury eyes. |
| H1 copy | **Functional, not emotional.** “Voli Milano Cracovia — prezzi e consigli” reads as SEO/comparator, not editorial invitation. Acceptable for route pages; not the language of Aman or Nat Geo. |
| Hero subcopy | **Strong honesty.** “Nessuna prenotazione diretta su VisitPolonia — confronta su Skyscanner” sets expectations clearly. |
| Bottom CTAs | **Good journey.** Guide + Pianifica il viaggio creates desire → planning arc. |

**Emotional read:** These pages serve travelers who are already in “booking mode.” They do not need to fall in love — they need to trust and act. The pages succeed at trust. They do not yet inspire.

### Skyscanner affiliate integration — APPROVED WITH NOTE

| Element | Assessment |
|---------|------------|
| Disclaimer | **Excellent.** “Link affiliato — prezzo invariato per te” — compact, transparent, Italian. Aligns with SPRINT-0002 honesty foundation. |
| CTA label | **Clear.** “Confronta prezzi su Skyscanner” — no false booking promises. |
| `rel="sponsored"` | Correct disclosure practice. |
| Gold variant on route pages | **Appropriate hierarchy.** Primary conversion action on dedicated route page. |
| Outline variant on homepage cards | **Density risk.** Every card now stacks: image → price → “Vedi quando partire” → “Guida completa rotta” → Skyscanner CTA + disclaimer. |

**Creative flag:** Homepage flight grid is approaching **comparator UI**, not **curated travel editorial**. For Marco and Elena, three buttons per card feels like Skyscanner with prettier photos — not VisitPolonia magic.

**Recommendation:** On homepage cards, demote Skyscanner to drawer/detail only. Keep full gold CTA on dedicated `/voli/*` pages where intent is higher.

### Homepage route card density — CONDITIONAL

The signal correctly flags visual density. Each card now exposes:
1. Detail drawer trigger (image + “Vedi quando partire”)
2. “Guida completa rotta” text link
3. Skyscanner affiliate button + disclaimer

**Assessment:** Not a blocker at 12 routes on homepage grid (typically 6–8 visible per city). **Becomes a problem at scale** or if additional affiliate partners are added.

### Growth honesty copy — PASS

| Change | Creative impact |
|--------|-----------------|
| Search bridge — no hotel / “in pochi secondi” overclaim | Protects trust; aligns with editorial voice |
| Flight section eyebrow → “Rotte dall'Italia” | Removes tech jargon (“Flight Intelligence”); more Italian, less startup |
| Trip designer aria-label without “AI” | Consistent with “Pianifica il viaggio” rebrand |
| Trust pillar → “Pianificatore + expertise locale” | Voice coherence |

These are small copy moves with outsized brand impact. Approved.

### Newsletter (Brevo live path) — NEUTRAL

Infrastructure change. Creative impact depends on `NEXT_PUBLIC_LIVE_NEWSLETTER=true` removing demo badge. Until live flag is on, newsletter section still reads as pre-launch. No visual regression.

### Sparkles icon on route landing page — MINOR FLAG

“Pianifica il viaggio” CTA still uses `Sparkles` icon in `route-landing-page.tsx`. SPRINT-0002 removed “AI” from customer voice; Sparkles remains a tech signifier. Replace with editorial icon (map, compass, pen) in a future polish pass. Not a blocker.

---

## Premium bar scorecard

| Dimension | Before SPRINT-0004 | After SPRINT-0004 |
|-----------|-------------------|-------------------|
| Brand visual consistency | 7/10 | 7.5/10 |
| Commercial honesty | 8/10 | 9/10 |
| Homepage flight section density | 6.5/10 | 5.5/10 |
| Route page utility | N/A | 7.5/10 |
| Route page desire | N/A | 5/10 |
| Luxury perception (overall) | 6.5/10 | 6/10 |

**Net effect:** Trust and consistency up. Luxury perception down slightly due to affiliate CTA stacking on homepage. Correct trade for revenue sprint if density is addressed before scale.

---

## Remaining creative gaps

| Priority | Item | Rationale |
|----------|------|-----------|
| **P1** | Remove Skyscanner CTA from homepage route cards; keep on `/voli/*` and drawer | Reduces comparator feel on inspirational homepage |
| **P1** | Emotional H1 layer on route pages | e.g. “Milano → Kraków · La perla medievale a due ore di volo” with price as secondary |
| **P2** | Replace Sparkles on route page planner CTA | Voice consistency with SPRINT-0002 |
| **P2** | Katowice route links to Kraków guide | Narrative gap — travelers notice wrong city story |
| **P3** | Route page hero — test 55vh cinematic vs 45vh utility | More immersion for high-intent pages |
| **P3** | Affiliate CTA micro-copy A/B | “Trova il tuo volo” vs “Confronta prezzi” — softer luxury tone |

---

## Relationship to prior sprints

| Sprint | Layer |
|--------|-------|
| SPRINT-0001–0003 | Honest visuals + trust + destinations |
| SPRINT-0004 | Monetization rails on honest foundation |

Revenue on a lying brand would be destructive. Revenue on an honest brand is sustainable. The affiliate disclaimer model should become the template for all future partner CTAs.

---

## Sign-off

SPRINT-0004 is **creative-approved with conditions.**

Ship state is visually coherent and ethically disclosed. Before expanding to 36 routes or adding second affiliate partner, resolve homepage card density.

**Monitor:** Homepage flight section — if bounce or scroll-through drops, first suspect is CTA overload, not photography.

---

*Report generated by Creative Director workflow. No code or design changes made during this review.*
