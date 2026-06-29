# Editorial Integrity Report — Excellence Audit

**Date:** 2026-06-29 11:08  
**Trigger:** `management/signals/editorial/excellence-audit.md`  
**Sprint:** SPRINT-0016 — Trust Before Scale  
**Auditor:** Editorial Director  
**Scope:** Site-wide Italian copy, facts, comparisons, pricing claims, CTAs, trust alignment  
**Platform reference:** `management/reports/platform/platform-report-2026-06-29-1100.md`

---

## Executive summary

**Overall editorial integrity score: 7.5 / 10** (up from ~5.5 pre–SPRINT-0009)

Trust infrastructure is materially stronger: honest comparisons, `/chi-siamo` transparency, verified homepage metrics, disclaimer layering on voli/budget/trip tools, and email copy without weekly-deal bait. The comparison cluster (Croazia, Praga, Budapest + hub) is a credibility asset.

**However, legacy defects remain in destination guides and homepage marketing blocks** — factual errors (trombone, risoerto, billy goats), English leakage (`Food lovers`, `As Seen In`), and overclaims (`Cibo incredibile`, «budget vale il doppio») undermine the trust positioning built in recent sprints.

**Recommendation:** Do not scale paid acquisition until Critical guide errors are fixed and homepage `why-poland` copy is aligned with SPRINT-0009 honesty standards. Engineering fix DEF-001 (Palermo → PMI) is resolved; editorial Criticals are separate.

---

## Audit checklist

| Area | Sampled | Result | Notes |
|------|---------|--------|-------|
| Italian grammar and tone | Homepage, 6 guides, 3 comparisons, hub, chi-siamo, voli sample, tools | **Partial pass** | Guide factual errors; marketing hyperbole on homepage |
| Destination facts (names, distances, highlights) | All 6 `destination-guides.ts` | **Fail** | 3 Critical factual/translation errors; Gdańsk «lungomare» imprecision |
| Comparison accuracy and fairness | Croazia, Praga, Budapest, hub | **Pass** | Rivals credited; no propaganda |
| Price/budget claims vs calculator | `budget-estimate.ts`, calculator UI, `why-poland.tsx` | **Partial pass** | Calculator honest; homepage «€45» / «doppio» unverified |
| CTA consistency | Budget, comparisons, flights, trip | **Partial pass** | «Stima» / «Calcola» mix — cosmetic |
| `/chi-siamo` vs `site-metrics.ts` | Both modules | **Pass** | 6 guides, 48 rotte, 2 strumenti, 4 legal — aligned |
| SEO titles/descriptions | Guides meta, `site.ts`, comparison pages | **Partial pass** | Poznań meta «billy goats»; Kraków meta «perla medievale» |
| Email honesty | Newsletter, budget/trip capture | **Partial pass** | Copy honest; live Brevo delivery unverified (P2) |
| Affiliate disclosure | chi-siamo, route pages, flights hub | **Pass** | Palermo affiliate bug fixed (engineering DEF-001) |
| English leakage | Components + guides scan | **Fail** | `Food lovers`, `As Seen In`, `Intelligence voli`, `Travel blog` |

---

## Defect register

### Critical (fix before paid ads)

| ID | Location | Issue | Fix |
|----|----------|-------|-----|
| **DEF-E001** | `destination-guides.ts` — Basilica di Santa Maria, Kraków | «Il **trombone** del guardiano» — wrong instrument; hejnał is played on a **tromba** (trumpet) | Replace «trombone» → «tromba» |
| **DEF-E002** | `destination-guides.ts` — Varsavia hero H1 | «ha **risoerto** dalle ceneri» — spelling error | Replace → «risorto» |
| **DEF-E003** | `quick-facts.tsx` — all destination pages | Label **«Food lovers»** in Italian guide UI | Replace → «Amanti del cibo» or «Gastronomia» |

### Major (fix in next editorial sprint)

| ID | Location | Issue | Fix |
|----|----------|-------|-----|
| **DEF-E004** | `destination-guides.ts` Poznań meta; `destinations.ts` card | **«billy goats»** — English in Italian copy (hero correctly uses «capretti») | «caprette del municipio» / Koziołki |
| **DEF-E005** | `why-poland.tsx` | **«Cibo incredibile»** contradicts SPRINT-0009 anti-overclaim; **«Voli da €45»** and **«budget vale il doppio»** unverified | Soften to editorial tone; add «da» / «spesso» qualifiers or remove numbers |
| **DEF-E006** | `featured-in.tsx` | Eyebrow **«As Seen In»** + H2 **«Hanno parlato di noi»** vs subline «la nostra storia sta iniziando» — tonal contradiction | English → «Come visto su»; headline → «Dove parleremo di noi» or similar |
| **DEF-E007** | Budget + trip email live success copy | Promises inbox **riepilogo**; API only stores Brevo attributes | Confirm automation or soften live message |
| **DEF-E008** | `/voli/*` programme | **36/48** routes lack `route-editorial.ts` enrichment | Phase 2 southern matrix per SPRINT-0007 backlog |
| **DEF-E009** | `destination-guides.ts` Gdańsk; `destinations.ts` | **Długi Targ** described as «lungomare» — it is a riverfront market, not sea promenade | «fronte mare» / «sul Motława»; reserve «lungomare» for Sopot |

### Minor (backlog)

| ID | Location | Issue |
|----|----------|-------|
| DEF-E010 | Kraków guide meta | «La **perla** medievale» — tired travel cliché |
| DEF-E011 | Trip designer hero/teaser | «viaggio **perfetto**» — marketing filler |
| DEF-E012 | `features.tsx` | «**Intelligence voli**» — partial English; prefer «Analisi voli» |
| DEF-E013 | `trust.ts` FEATURED_SLOTS | «**Travel blog**» label |
| DEF-E014 | Route pages | Eyebrow «Milano → Cracovia» vs H1 «da… a» |
| DEF-E015 | Budget calculator | One-way flight not stated in page hero (breakdown OK) |
| DEF-E016 | CTA labels | «Stima il budget» / «Calcola il budget» / «Calcola la stima» — harmonise |
| DEF-E017 | Comparison child pages | No «Torna a /confronta» hub link |
| DEF-E018 | Kraków vs Cracovia naming | Dual convention (guides vs voli) — intentional SEO; document in style guide |
| DEF-E019 | Legal pages | Not professionally reviewed — **P0 before paid ads** |

---

## Area reviews (detail)

### Comparison cluster — PASS

Sampled `/confronta`, Croazia, Praga, Budapest. All credit rivals fairly; thermal/sea/city-break angles distinct on hub. Inline budget links present. Closing lines direct readers to independent sources for competitors. No regressions since SPRINT-0014/0015 approvals.

### Trust & funnel copy — PASS (with P2 email caveat)

- `/chi-siamo`: affiliate, demo badges, testimonial nature — accurate
- `site-metrics.ts`: verifiable counts match founder claims
- Newsletter/community: editorial cadence, no weekly deals
- Email gates: «niente offerte esclusive» on budget + trip
- `/flights` hub: disclaimer + subtle tool/comparison links

### Destination guides — FAIL (Critical errors)

Six guides in `destination-guides.ts`. Kraków and Varsavia contain spelling/terminology errors that a Polish or culturally literate Italian reader would catch immediately — damaging for «expert local» positioning. Poznań meta inconsistency (capretti in hero, billy goats in meta).

### Homepage marketing — PARTIAL FAIL

`why-poland.tsx` reintroduces superlatives removed elsewhere. Conflicts with stats-counters honesty and chi-siamo voice.

### Voli programme — PASS (structure) / PARTIAL (depth)

48 routes with disclaimers, Katowice CTA honesty, 12 enriched money pages. Template thinness on 36 routes is SEO/editorial debt, not trust fraud.

---

## SPRINT-0016 platform sprint (no copy shipped)

| Item | Editorial impact |
|------|------------------|
| Palermo affiliate `palm` → `pale` | Critical revenue/trust bug fixed — users no longer sent to Palma |
| `check:trust` automation | Prevents link/affiliate regressions; does not catch copy errors |
| No new pages or copy | Integrity gaps above are pre-existing |

---

## Priority remediation order

1. **DEF-E001, E002, E003** — Critical guide/UI errors (1–2 hour copy pass)
2. **DEF-E004, E005, E006** — Homepage + Poznań alignment with trust brand
3. **DEF-E009** — Gdańsk geographic precision
4. **DEF-E007 + DEF-E019** — Before `LIVE_NEWSLETTER=true` and paid ads
5. **DEF-E008** — Route editorial phase 2 (growth SEO)

---

## Sign-off

| Question | Answer |
|----------|--------|
| Safe to merge SPRINT-0016 engineering? | **Yes** |
| Safe to launch paid acquisition? | **No** — fix Critical + Major trust conflicts first |
| Comparison cluster ready? | **Yes** |
| Guides ready for premium positioning? | **No** — until DEF-E001–E004 resolved |

**Next editorial sprint recommendation:** «Guide integrity pass» — fix Critical/Major defects in `destination-guides.ts`, `quick-facts.tsx`, `why-poland.tsx`, `featured-in.tsx` only. No new features.

---

## Processed signals

- `management/signals/editorial/excellence-audit.md` — consumed
- `management/signals/editorial/review.md` — consumed (SPRINT-0016 platform review)
