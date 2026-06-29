# Editorial Report — SPRINT-0017 Guide & Trust Copy Integrity

**Date:** 2026-06-29 11:20  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0017 — Guide & Trust Copy Integrity  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-29-1113.md`  
**Prior audit:** `editorial-integrity-report-2026-06-29.md` (SPRINT-0016)

---

## Executive summary

**Verdict: APPROVED — PASS**

SPRINT-0017 closes all **3 Critical** and **4 targeted Major** defects from the SPRINT-0016 integrity audit. Grep verification confirms forbidden strings eliminated. Spot-checks confirm factual fixes (tromba, risorto), Italian UI labels, Poznań Koziołki copy, Gdańsk Motława geography, softened homepage claims, and honest featured-in framing.

**Open editorial Critical: 0** — confirmed.

Site integrity score rises to **~8 / 10**. Residual Minor debt (perfetto, Family friendly, route depth, Brevo, legal) does not block merge or cautious organic growth; paid acquisition still requires P0 legal review and Brevo delivery confirmation.

---

## DEF-E001–E006, E009 — verification

| ID | Claimed fix | Verified | Verdict |
|----|-------------|----------|---------|
| **DEF-E001** | trombone → tromba | `destination-guides.ts` L156 «La tromba del guardiano» | **Resolved** |
| **DEF-E002** | risoerto → risorto | Varsavia hero «ha risorto dalle ceneri» | **Resolved** |
| **DEF-E003** | Food lovers → Amanti del cibo | `quick-facts.tsx` L23 | **Resolved** |
| **DEF-E004** | billy goats → caprette/Koziołki | Poznań meta + `destinations.ts` card | **Resolved** |
| **DEF-E005** | why-poland softened | «Cibo incredibile» → «Cucina sorprendente»; wallet copy qualified («spesso», «poche decine di euro») | **Resolved** |
| **DEF-E006** | featured-in tone | «Come visto su» / «Dove parleremo di noi» — aligns with subline | **Resolved** |
| **DEF-E009** | Gdańsk Motława | «mercato sul Motława»; no Długi Targ as «lungomare» | **Resolved** |

### Grep guard

Zero matches: `trombone`, `risoerto`, `Food lovers`, `billy goats`, `As Seen In`, `Hanno parlato`, `Intelligence voli`, `Travel blog`. **Pass.**

---

## Quick wins — verification

| ID | Fix | Verdict |
|----|-----|---------|
| **DEF-E012** | «Analisi voli» in `features.tsx` | **Resolved** |
| **DEF-E013** | «Blog di viaggio» in `trust.ts` FEATURED_SLOTS | **Resolved** |
| **DEF-E017** | «← Torna a tutti i confronti» on 3 comparison pages | **Resolved** |

---

## Image fix (editorial/visual cross-check)

**DEF-VIS-002:** Malta Lake attraction image key `masuriaAerial` → `poznanCytadela`. Corrects wrong-region lake photo (Masuria on Poznań page). Using Cytadela image for Malta Lake is an acceptable interim — distinct from showing another region's landscape. **Pass** for sprint scope.

---

## Residual Minor debt (non-blocking)

| Item | Location | Priority |
|------|----------|----------|
| «Natura incontaminata» | `why-poland.tsx` | P3 — soft overclaim |
| «Family friendly» | `why-poland.tsx` | P3 — English label |
| «mix perfetto» | `destinations.ts` Gdańsk | P3 |
| «perla medievale» / «Scopri Kraków» | Kraków guide meta | P3 |
| «viaggio perfetto» | trip-designer hero | P3 |
| 36/48 voli without route editorial | `route-editorial.ts` | P3 |
| Brevo live riepilogo delivery | budget + trip email | P2 |
| Legal pages professional review | `/privacy`, `/terms`, etc. | **P0** before paid ads |

---

## Alignment with SPRINT-0009 honesty standards

Homepage `why-poland` and `featured-in` no longer contradict chi-siamo / stats-counters positioning. Destination guides recover credibility for «italiano che vive in Polonia» expert voice on the fixed facts.

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| All SPRINT-0016 Critical defects cleared | ✓ |
| Targeted Major copy defects cleared | ✓ |
| Grep guard clean | ✓ |
| Comparison hub back-links | ✓ |
| Ready for paid acquisition | — Legal P0 + Brevo P2 still required |

**Editorial recommendation:** Merge SPRINT-0017. Schedule optional **SPRINT-0018** for why-poland residual Minors + route editorial phase 2 when growth resumes.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
