# Platform Report — SPRINT-0012 Polonia vs Praga Comparison

**Date:** 2026-06-26 21:02  
**Sprint:** SPRINT-0012 (P1)  
**Scope:** `/confronta/polonia-vs-praga` comparison page.

---

## Summary

Shipped second comparison page mirroring SPRINT-0008 Croazia pattern: honest Italian copy crediting Prague strengths, internal links to routes/guides, cross-links between comparison pages.

**Verification:** `npm run build` ✓ (73 pages) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## New page

| URL | Files |
|-----|-------|
| `/confronta/polonia-vs-praga` | `comparison-polonia-praga.ts`, `polonia-vs-praga/page.tsx` |

**Sections:** Costo · Città e cultura · Natura · Voli dall'Italia · Per chi conviene Polonia / Praga

**Prague credited:** Old Town, Ponte Carlo, birra, city break compatto

**Poland credited:** breadth of cities, value, Masuria/Tatra/Baltic

---

## Link audit

| Type | Links |
|------|-------|
| `/voli/*` | milano/krakow, roma/warsaw, milano/gdansk, bologna/krakow, venezia/warsaw (5) |
| `/destinations/*` | krakow, warsaw, gdansk |
| Tools | `/strumenti/budget-viaggio-polonia` |
| Cross-compare | `/confronta/polonia-vs-croazia` ↔ `/confronta/polonia-vs-praga` |

---

## Integration

- `sitemap.ts` — `/confronta/polonia-vs-praga` (priority 0.85)
- Croazia page — reciprocal link to Praga comparison

---

## Runtime verification (`next start`)

| URL | Status | Check |
|-----|--------|-------|
| `/confronta/polonia-vs-praga` | **200** | Ponte Carlo + 15 `/voli/` refs |
| `/confronta/polonia-vs-croazia` | **200** | link to Praga page |
| `/flights` | **200** | regression |

---

## Constraints honored

- Exactly 1 new page
- No new email capture
- Honest tone — «nessuno dei due è megliore in assoluto»
