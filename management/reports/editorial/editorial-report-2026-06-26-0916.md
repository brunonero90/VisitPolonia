# Editorial Report — SPRINT-0005 Flights Hub Recovery

**Date:** 2026-06-26 09:16  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0005 — Flights Hub Recovery  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-26-0817.md`  
**Prior editorial:** `editorial-report-2026-06-25-1940.md` (SPRINT-0004 P3 items)

---

## Executive summary

**Verdict: APPROVED with one Katowice UX copy fix recommended**

SPRINT-0005 is primarily technical (restoring `/flights` from HTTP 500), but the bundled creative polish closes two SPRINT-0004 editorial recommendations: natural Italian H1 grammar («da… a») and Katowice → Cracovia guide disclosure. Hero alt text on route landing pages now uses `getImageAlt()`.

Affiliate CTA density on the route card grid was reduced — a positive editorial/UX decision that keeps monetization in the drawer and dedicated `/voli/*` pages without making the hub feel like an ad wall.

One remaining inconsistency on Katowice route pages: the guide CTA card still reads «Guida a Katowice» while linking to the Cracovia guide. The explanatory paragraph below airport tips is good; the card label should match.

---

## Verification — SPRINT-0004 follow-ups

| Item | SPRINT-0004 priority | Status | Verdict |
|------|---------------------|--------|---------|
| Route H1 «Voli da X a Y» | P3 | ✓ `route-landing-page.tsx` + metadata | **Resolved** |
| Meta title/description da/a | P3 | ✓ `voli/.../page.tsx` | **Resolved** |
| Katowice → Cracovia disclosure | P3 | ⚠ Partial | Body copy ✓; CTA label ✗ |
| Hero `getImageAlt()` on route pages | P3 | ✓ Landing hero only | **Partial** — route cards still `alt={destinationName}` |

---

## Copy fixes — signal verification

### H1 and metadata

**Before (SPRINT-0004):** «Voli Milano Cracovia — prezzi e consigli»  
**After:** «Voli da Milano a Cracovia — prezzi e consigli»

Meta description: «Voli da {origine} a {destinazione} {prezzo}…» — reads naturally in Italian SERPs. **Pass.**

**Minor inconsistency:** Eyebrow label above H1 still uses arrow notation («Voli Milano → Cracovia») while H1 uses «da… a». Not wrong, but mixed conventions on same hero. P3 harmonization: pick one style.

### Katowice route disclosure

Body copy (after airport tips):

> «La guida collegata è quella di Cracovia: l'aeroporto di Katowice (KTW) è spesso usato come alternativa economica per il sud della Polonia, con collegamenti bus verso Cracovia in circa 1h30.»

**Editorial quality:** Clear, honest, useful for Italian travellers. Accurate framing. **Pass.**

**Problem — guide CTA card:**

```text
Guida a {route.destinationName}  →  renders «Guida a Katowice»
href → /destinations/krakow
```

A reader who clicks expecting a Katowice guide will land on Cracovia. The paragraph mitigates this only if they scroll past the CTA. **Recommend:** For `destinationId === "katowice"`, card should read «Guida a Cracovia (da KTW)» or similar.

### Hero alt text

`getImageAlt(route.imageKey, route.destinationName)` on route landing heroes — **Pass.** Fallback to city name when metadata missing is sensible.

`route-card.tsx` grid images unchanged (`alt={route.destinationName}`) — acceptable for hub cards; lower priority than landing pages.

### Trip planner CTA icon

Sparkles → Compass on route landing «Pianifica il viaggio» card — reduces false «AI magic» signalling. Aligns with SPRINT-0002 honesty positioning. **Pass.**

---

## Affiliate placement — editorial UX review

| Surface | Skyscanner CTA | Assessment |
|---------|----------------|------------|
| `/flights` route card grid | Removed | ✓ Hub feels editorial, not salesy |
| Route detail drawer | Retained | ✓ Natural conversion moment |
| 12 `/voli/*` pages | Retained | ✓ Dedicated intent pages |
| «Guida completa rotta» link on cards | Added | ✓ Good internal linking to long-form |

Disclaimer «Link affiliato — prezzo invariato per te» unchanged — **Pass.**

---

## `/flights` hub — functional editorial note

Runtime 500 fix is out of editorial scope, but impact is high: search funnel and «Cerca il tuo viaggio» widget now reach a working flights hub. Editorial copy on `flights-page-content.tsx` (Milano/Roma SEO articles) remains intact and honest.

---

## Remaining cross-sprint editorial debt (unchanged)

| Item | Priority | Status |
|------|----------|--------|
| `site.ts` meta «hotel… incredibili» | P2 | Open |
| `trust.ts` community newsletter «nella tua inbox» | P2 | Open |
| `site-metrics.ts` unverified counts | P2 | Open |
| Legal review before paid ads | P0 | Open |
| 36 additional route pages | — | SPRINT-0006 deferred |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| H1 da/a grammar | ✓ Approved |
| Metadata alignment | ✓ Approved |
| Katowice disclosure (body) | ✓ Approved |
| Katowice guide CTA label | ⚠ Fix recommended |
| Hero alt on landing pages | ✓ Approved |
| Affiliate density on hub | ✓ Approved |
| `/flights` reachable | ✓ (technical — verified per platform report) |

**Editorial recommendation:** Merge SPRINT-0005. File Katowice CTA label as **P2** quick copy fix (one conditional string). No blocker for organic traffic.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
