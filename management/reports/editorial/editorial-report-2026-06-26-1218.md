# Editorial Report — SPRINT-0007 Money Page Editorial Depth

**Date:** 2026-06-26 12:18  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0007 — Money Page Editorial Depth  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-26-1206.md`  
**Prior editorial:** `editorial-report-2026-06-26-1133.md` (SPRINT-0006 route scale)

---

## Executive summary

**Verdict: APPROVED**

SPRINT-0007 delivers on the SPRINT-0006 follow-up: twelve high-intent `/voli/*` money pages now carry unique Italian prose — an emotional hero subtitle and a «Perché questa rotta» block — without touching H1 grammar, disclaimers, affiliate placement, or Katowice CTA logic.

Copy quality is materially above template-only pages: practical airport advice (Modlin vs Chopin), honest scalo disclosure on `napoli-gdansk` and `palermo-krakow`, and no price promises in editorial fields. Tone is closer to Condé Nast utility travel than generic SEO filler.

**Residual gaps:** 36 routes still template-only; a handful of soft superlatives and one «perfetta»; mixed Polish/Italian placename spellings in body copy.

---

## Verification — SPRINT-0006 follow-up

| Item | Status | Verdict |
|------|--------|---------|
| Unique «Perché questa rotta» on top traffic routes | ✓ 12 entries in `route-editorial.ts` | **Partially resolved** (12/48) |
| No regressions on H1, disclaimers, Katowice CTA | ✓ Platform spot-check | **Pass** |
| Non-enriched routes unchanged | ✓ e.g. `/voli/bari/warsaw` | **Pass** |

---

## Copy review — route by route

| Route | emotionalSubtitle | whyThisRoute | Verdict |
|-------|-------------------|--------------|---------|
| milano-krakow | Evocative, no false claims | Practical hub argument; «più frequenza low-cost» is assertive but plausible | **Pass** (P3 superlative) |
| milano-warsaw | Clear positioning vs Cracovia | Excellent Modlin/Chopin + rail hub advice | **Pass** |
| milano-gdansk | Seasonal Baltic hook | Honest on seasonal directs; good pacing advice | **Pass** |
| roma-krakow | «Due ore» is flight-time shorthand | Zakopane/Wieliczka day-trip note useful | **Pass** (P3: door-to-door) |
| roma-warsaw | Strong museum/food angle | Modlin/Chopin warning — essential, well written | **Pass** |
| roma-gdansk | Good contrast hook | «perfetta» + «diretti in alta stagione» — qualified | **Pass** (P3 «perfetta») |
| napoli-krakow | Southern Italy angle | Direct-flight claim aligns with route data | **Pass** |
| napoli-warsaw | Understated vs Cracovia | «in diverse stagioni» qualifies airline claim | **Pass** |
| napoli-gdansk | Mediterranean–Baltic frame | Scalo acknowledged; compares vs nord Italia honestly | **Pass** |
| bologna-krakow | Regional airport utility | Morning-flight + afternoon check-in — concrete | **Pass** |
| venezia-krakow | Lagoon-to-Rynek arc | Treviso/Marco Polo split — accurate for audience | **Pass** (P3 hyperbole on Rynek) |
| palermo-krakow | Sicily connectivity | Scalo reality stated; duration comparison advice | **Pass** |

---

## Pattern & honesty compliance

| Criterion | Status |
|-----------|--------|
| No price promises in `emotionalSubtitle` / `whyThisRoute` | ✓ |
| Scalo routes (`napoli-gdansk`, `palermo-krakow`) disclose connectivity | ✓ |
| Editorial aligns with `isDirectRoute()` logic in `flight-routes.ts` | ✓ |
| Hero disclaimer + `PRICE_DISCLAIMER` unchanged below fold | ✓ |
| Emotional subtitle sits below H1, does not replace utility subline | ✓ |
| Exactly 12 routes — no scope creep | ✓ |

---

## Language & style notes

### Strengths
- Italian throughout; no English leakage in new copy.
- Airport literacy (Malpensa/Orio, Fiumicino/Ciampino, Treviso/Marco Polo, Modlin/Chopin) reads as insider utility — on-brand for VisitPolonia.
- Scalo copy advises total travel time comparison rather than hiding reality — trust-positive.

### Minor issues (P3, non-blocking)

| Issue | Example | Recommendation |
|-------|---------|----------------|
| Residual marketing adjective | roma-gdansk: «La città è **perfetta** per chi ama…» | Replace with «ideale» or cut adjective |
| Unverifiable superlative | milano-krakow: «più frequenza low-cost verso la Polonia» | Soften to «tra le rotte con più frequenza» |
| Flight-time shorthand | roma-krakow: «in due ore» | Acceptable in subtitle; optional footnote not required |
| Placename spelling mix | «Gdańsk», «Łódź» alongside Italian «Danzica», «Cracovia» | Prefer Italian forms in Italian body copy for consistency |
| Hyperbole | venezia-krakow: «piazza più fotografata d'Europa centrale» | Acceptable travel tone; optional trim later |

---

## Placement & UX (editorial)

- **Hero:** Gold `emotionalSubtitle` under H1 gives emotional lift without displacing the factual subline (Skyscanner disclosure, airport code). Hierarchy works.
- **Body:** «Perché questa rotta» above price calendar contextualises utility content — correct information architecture for money pages.

---

## Remaining cross-sprint editorial debt

| Item | Priority | Notes |
|------|----------|-------|
| 36 non-enriched `/voli/*` routes | P3 | Next batch: Bari/Catania/Palermo × remaining dests |
| Eyebrow «Milano → Cracovia» vs H1 «da… a» | P3 | Unchanged |
| `site.ts` meta «incredibili» | P2 | Unchanged |
| `trust.ts` newsletter «nella tua inbox» | P2 | Unchanged |
| `site-metrics.ts` unverified counts | P2 | Unchanged |
| Legal review before paid ads | P0 | Unchanged |

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| 12 money pages enriched with unique Italian copy | ✓ Approved |
| Honest connectivity & airport advice | ✓ Approved |
| No disclaimer / affiliate regressions | ✓ Approved |
| SPRINT-0006 thin-content mitigation (phase 1) | ✓ Approved |

**Editorial recommendation:** Merge SPRINT-0007. Before scaling paid acquisition on southern routes, schedule SPRINT-0008 editorial pass on the next 8–12 routes (Palermo/Bari/Catania matrix) using the same `route-editorial.ts` pattern and the style notes above.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
