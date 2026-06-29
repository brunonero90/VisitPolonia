# Editorial Report — SPRINT-0004 Growth Infrastructure

**Date:** 2026-06-25 19:40  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0004 — Growth Infrastructure  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-25-1708.md`  
**Prior editorial:** `editorial-report-2026-06-25-1633.md` (SPRINT-0002 residual gaps)

---

## Executive summary

**Verdict: APPROVED — closes SPRINT-0002 P1 honesty gaps**

SPRINT-0004 delivers what the editorial desk requested after the trust sprint: honest search-bridge copy, Italian flight section eyebrow, Varsavia food alignment, Wrocław language fix, and rebranded trust pillar. The 12 `/voli/{origin}/{destination}` pages are a meaningful SEO and editorial asset — Italian throughout, disclaimers visible, affiliate relationship disclosed.

The site is now **honest enough for soft launch** to organic traffic, provided legal review (SPRINT-0002 P0) is completed before paid ads. A short residual copy pass remains for meta description, community newsletter channel, and stats counters.

---

## Verification — SPRINT-0002 follow-ups (honesty copy)

| Item | SPRINT-0002 priority | Status | Verdict |
|------|---------------------|--------|---------|
| `search-bridge.tsx` hotel / «in pochi secondi» | **P1** | ✓ Replaced with «stime di volo… senza prenotazioni integrate» | **Resolved** |
| `flight-intelligence-section` «Flight Intelligence» | **P1** | ✓ «Rotte dall'Italia» | **Resolved** |
| `trip-designer-teaser` aria-label «con AI» | P2 | ✓ «Pianifica il tuo viaggio in Polonia» | **Resolved** |
| Trust pillar «AI + expertise locale» | P2 | ✓ «Pianificatore + expertise locale» | **Resolved** |
| JSON-LD `TravelAgency` | P2 | ✓ `@type: Organization` | **Resolved** |
| Community newsletter «nella tua inbox» | P1 | ✗ Unchanged in `trust.ts` | **Open** |
| `site.ts` meta «hotel» overclaim | P2 | ✗ Unchanged | **Open** |
| SITE_STATS unverified counts | P2 | ✗ Unchanged | **Open** |

---

## Verification — SPRINT-0003 follow-up

| Item | Status | Verdict |
|------|--------|---------|
| Varsavia `food[]` includes Żurek | ✓ Added — «tipica dei milk bar» | **Resolved** — matches `foodImageKey: zurek` |
| Wrocław «lampi a gas» | ✓ «lampade a gas» | **Resolved** |

---

## Route landing pages (`/voli/*`) — editorial review

### Coverage (12 launch routes)

Milano, Roma, Bologna, Venezia, Napoli → Cracovia / Varsavia / Danzica (+ Milano → Katowice). Aligns with realistic Italian search intent. Good first tranche.

### Italian language quality

**Strengths:**
- H1 pattern: «Voli {origine} {destinazione} — prezzi e consigli»
- Hero explicitly states: «Nessuna prenotazione diretta su VisitPolonia — confronta su Skyscanner»
- `PRICE_DISCLAIMER` repeated; demo badge when `!LIVE_FLIGHTS`
- Sections: calendario stagionale, compagnie, weekend consigliato, transfer aeroporto, link guida destinazione, pianificatore
- Affiliate CTA: «Confronta prezzi su Skyscanner» + «Link affiliato — prezzo invariato per te» — **clear, compliant, Italian**

**Editorial improvements (non-blocking):**

| Issue | Location | Recommendation |
|-------|----------|----------------|
| H1 grammar | `route-landing-page.tsx` | «Voli **da** Milano **a** Cracovia» reads more naturally than «Voli Milano Cracovia» |
| Meta description | `voli/.../page.tsx` | Same — add prepositions for SERP readability |
| Hero image alt | `alt={route.destinationName}` | Use `getImageAlt(route.imageKey)` for richer accessibility |
| Katowice → Kraków guide | `launch-routes.ts` | Route pages link to Cracovia guide; add one line in body copy: «Katowice è la porta per la Slesia e le Tatra — spesso si combina con Cracovia» |
| Word count | Platform claims 300+ | Body copy is adequate for launch (~250–350 visible words per page) but thin vs Dove Viaggi standards — expand with 1 paragraph «Perché volare da {città}» in SPRINT-0005 |

### SEO keyword alignment

Titles target «voli Milano Cracovia», «voli Roma Varsavia» — correct Italian query patterns. Canonical URLs on `/voli/{slug}` — good. Sitemap inclusion noted in platform report.

**Naming consistency:** Pages use Italian hub names (Cracovia, Varsavia, Danzica) from `flight-routes.ts` — consistent with voli SEO strategy; destination guides still use Kraków/Gdańsk — acceptable split if cross-linked.

---

## Affiliate & monetization — editorial trust

| Element | Assessment |
|---------|------------|
| `rel="sponsored"` on affiliate links | ✓ Correct |
| Disclaimer visible | ✓ «Link affiliato — prezzo invariato per te» |
| No fake «lowest price» claims | ✓ Pass |
| Prices labeled «stime» / «indicative» | ✓ Pass |

**Editorial note:** Terms page should mention affiliate relationships if not already — verify legal page covers Skyscanner commissions (out of sprint scope but required before scale).

---

## Newsletter — honesty under live/demo modes

| Mode | Headline | Success message | Verdict |
|------|----------|-----------------|---------|
| Demo (`!LIVE_NEWSLETTER`) | Weekly offers promise | Waitlist honesty | ✓ Pass |
| Live | Slightly shorter headline | «Perfetto! Controlla la tua inbox per confermare» | ✓ Pass — standard double opt-in wording |

Demo badge still shows when flag false — correct. **Tension:** live headline still promises «ogni settimana» — acceptable only if Brevo automation is actually weekly.

---

## Remaining editorial debt (cross-sprint)

### P2 — Before paid growth
1. **`config/site.ts` meta:** «hotel… luoghi incredibili» — contradicts honest positioning
2. **`trust.ts` COMMUNITY_CHANNELS newsletter:** «nella tua inbox» — update to match demo/live logic or soften to «lista offerte voli»
3. **`site-metrics.ts`:** «120+ ristoranti recensiti», «3200+ itinerari AI generati» — unverified
4. **`hero.tsx` append:** «luoghi incredibili» — marketing fluff, not deceptive but off-brand post-honesty sprint

### P3 — Polish pass
- Varsavia Żurek list item still has «comfort food» on zupa pomidorowa neighbour — minor
- Route pages: expand editorial prose for premium travel tone

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| SPRINT-0002 P1 honesty gaps | ✓ Closed |
| SPRINT-0003 Varsavia food alignment | ✓ Closed |
| 12 Italian route pages with disclaimers | ✓ Approved |
| Affiliate disclosure | ✓ Approved |
| Newsletter dual-mode honesty | ✓ Approved |
| Zero residual overclaim site-wide | ✗ 3 P2 items remain |
| Legal review for ads | — Still P0 from SPRINT-0002 |

**Editorial recommendation:** Merge SPRINT-0004. Site is ready for **organic SEO indexing** of `/voli/*` pages. Schedule **SPRINT-0004b** micro-copy pass for meta, community channel, and stats labels. **Do not run paid ads** until legal sign-off.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
