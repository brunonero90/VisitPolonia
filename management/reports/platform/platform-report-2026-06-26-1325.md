# Platform Report — SPRINT-0008 Growth Conversion Tools

**Date:** 2026-06-26 13:25  
**Sprint:** SPRINT-0008 (P1)  
**Scope:** Budget calculator + Polonia vs Croazia comparison page.

---

## Summary

Shipped two top-of-funnel growth tools that funnel traffic to `/voli/*` and destination guides: budget estimator with disclaimers, and an honest Italy-facing comparison page.

**Verification:** `npm run build` ✓ (69 pages, +2) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## New pages

| URL | Purpose |
|-----|---------|
| `/strumenti/budget-viaggio-polonia` | Flight + daily spend estimator |
| `/confronta/polonia-vs-croazia` | SEO comparison with internal links |

---

## Budget calculator

**Files:**
- `src/lib/budget-estimate.ts` — range logic, `BUDGET_DISCLAIMER`
- `src/components/tools/budget-calculator.tsx` — interactive UI
- `src/app/strumenti/budget-viaggio-polonia/page.tsx`

**Inputs:** origin (8 cities), destination (6), days (2–14), style (economico/medio/comfort)

**Output:** flight band from `route.priceFrom` + daily spend ranges → total €min–€max

**Sample (Milano → Cracovia, 4 giorni, medio):** ~€249–€401 total range (indicative)

**CTAs:** «Vedi voli da {origine} a {destinazione}» → `/voli/...`; guide link → `/destinations/...`

**Cross-link:** comparison page linked from calculator footer

---

## Comparison page

**Files:**
- `src/content/comparison-polonia-croazia.ts` — Italian copy module
- `src/app/confronta/polonia-vs-croazia/page.tsx`

**Sections:** Costo · Città e cultura · Natura e mare · Voli dall'Italia · Per chi conviene

**Link audit (≥3 `/voli/*` required):**
- `/voli/milano/krakow`
- `/voli/milano/gdansk`
- `/voli/roma/krakow`
- `/voli/roma/warsaw`
- `/voli/napoli/krakow`
- `/destinations/krakow`, `/gdansk`, `/warsaw`
- CTA → budget calculator

Tone: acknowledges Croatia strengths (Adriatic sea, Dubrovnik, summer coast).

---

## Integration

- `sitemap.ts` — both URLs added (priority 0.85)
- `/flights` — one subtle link: «Stima il budget del viaggio in Polonia»
- No homepage affiliate density added

---

## Runtime verification (`next start`)

| URL | Status | Check |
|-----|--------|-------|
| `/strumenti/budget-viaggio-polonia` | **200** | disclaimer + voli CTA |
| `/confronta/polonia-vs-croazia` | **200** | 15 `/voli/` link refs |
| `/flights` | **200** | regression |
| `/sitemap.xml` | **200** | both new URLs |

---

## Constraints honored

- Exactly 2 new pages
- No live API, no Booking.com affiliate
- Honest disclaimers on calculator
- SPRINT-0005 affiliate placement unchanged
