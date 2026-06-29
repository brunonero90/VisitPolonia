# Editorial Report — SPRINT-0006 Route Scale

**Date:** 2026-06-26 11:33  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0006 — Route Scale  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-26-1107.md`  
**Prior editorial:** `editorial-report-2026-06-26-0916.md` (SPRINT-0005 Katowice CTA)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0006 closes the SPRINT-0005 Katowice CTA issue and scales the `/voli/*` programme from 12 to 48 pages — full 8×6 matrix of Italian departure cities × Polish destinations. All new pages inherit the editorial standards established in SPRINT-0004/0005: «Voli da X a Y» grammar, price disclaimers, demo badges, honest Skyscanner disclosure, and descriptive hero alt text.

The Katowice fix is implemented correctly via `getGuideCardTitle()`. Body disclosure paragraph retained. No regressions spotted on pattern compliance.

**Caveat:** 36 new pages are template-identical beyond route-specific data (prices, airlines, tips). Acceptable for launch-scale SEO, but long-term editorial enrichment per origin city remains a backlog item.

---

## Verification — SPRINT-0005 follow-up

| Item | Status | Verdict |
|------|--------|---------|
| Katowice guide CTA «Guida a Cracovia (da KTW)» | ✓ `getGuideCardTitle()` in `launch-routes.ts` + used in `route-landing-page.tsx` | **Resolved** |
| Katowice body disclosure (KTW → Cracovia bus) | ✓ Unchanged below airport tips | **Pass** |
| Applies to all 8 Katowice routes | ✓ Function keyed on `destinationId === "katowice"` | **Pass** |

---

## Route scale — editorial & SEO assessment

### Coverage

| Metric | Before | After |
|--------|--------|-------|
| `/voli/*` pages | 12 | **48** |
| Italian cities | 8 | 8 (Milano, Roma, Napoli, Bari, Catania, Bologna, Venezia, Palermo) |
| Polish destinations | 6 | 6 (Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice) |

**High-value additions:** Napoli/Palermo/Bari/Catania pairs — addresses real Italian search demand from sud Italia previously underserved.

### Pattern compliance (spot-checked)

| Element | All 48 pages | Verdict |
|---------|--------------|---------|
| H1 | «Voli da {origine} a {destinazione} — prezzi e consigli» | ✓ |
| Meta title/description | Matches H1 da/a grammar | ✓ |
| Hero subline | «Nessuna prenotazione diretta su VisitPolonia» | ✓ |
| `PRICE_DISCLAIMER` | Present | ✓ |
| Demo badge | When `!LIVE_FLIGHTS` | ✓ |
| Skyscanner CTA + affiliate disclaimer | On page (not hub grid) | ✓ |
| Hero alt | `getImageAlt(route.imageKey, …)` | ✓ |
| «Guida completa rotta» on hub cards | All 48 now `isLaunchRoute` | ✓ |

### Template duplication risk

Each page shares identical section structure: calendario prezzi, compagnie, weekend consigliato, transfer aeroporto, guide + pianificatore CTAs. Route-specific data (duration, `flightTypeLabel`, scalo vs diretto, airport tips) differentiates pages sufficiently for **utility SEO** at this stage.

**Editorial recommendation for SPRINT-0007+:** Add one unique paragraph per page — e.g. «Perché volare da Palermo a Danzica» or «Cosa fare un weekend a Breslavia partendo da Bari» — to avoid thin-content signals as index grows.

### Honesty on connectivity

Flight data correctly marks southern routes (Bari, Catania, Palermo) as «1 scalo» where applicable. Template copy does not falsely promise direct flights. **Pass.**

### Naming

URLs use slug IDs (`palermo`, `krakow`); display names use Italian forms (Cracovia, Varsavia, Danzica) from `flight-routes.ts`. Consistent with established voli SEO strategy.

---

## Katowice pages — full editorial review

For all 8 origins → Katowice:

- **H2** «All'arrivo a Katowice» — accurate (airport is KTW)
- **Guide CTA** «Guida a Cracovia (da KTW)» — honest about destination guide
- **Subtext** «Itinerari, quartieri, cibo e attrazioni in italiano» — accurate for linked Cracovia guide
- **Body disclosure** explains bus to Cracovia ~1h30 — good practical advice

No remaining misleading elements on Katowice routes. **Pass.**

---

## Minor inconsistencies (P3, non-blocking)

| Issue | Location | Note |
|-------|----------|------|
| Eyebrow «Voli Milano → Cracovia» vs H1 «da… a» | `route-landing-page.tsx` hero | Carried from SPRINT-0005; cosmetic |
| Route card grid alt | `route-card.tsx` | Still `destinationName` only; landing pages fixed |
| Zakopane absent from matrix | By design | No KTW-only guide page; Katowice covers Silesia hub |

---

## Remaining cross-sprint editorial debt (unchanged)

| Item | Priority |
|------|----------|
| `site.ts` meta «hotel… incredibili» | P2 |
| `trust.ts` community newsletter «nella tua inbox» | P2 |
| `site-metrics.ts` unverified counts | P2 |
| Legal review before paid ads | P0 |
| Per-route unique editorial paragraph | P3 (new) |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Katowice CTA fix (8 routes) | ✓ Approved |
| 48-page scale with pattern compliance | ✓ Approved |
| Honest disclaimers & affiliate disclosure | ✓ Approved |
| No SPRINT-0005 regressions | ✓ Approved |
| Premium long-form depth per route | — Deferred |

**Editorial recommendation:** Merge SPRINT-0006. The `/voli/*` programme is now structurally complete for Italian flight-intent SEO. Next editorial investment: unique copy blocks per high-traffic routes (Milano/Roma → Cracovia, Varsavia) before scaling paid acquisition.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
