# Platform Report — SPRINT-0041 Vienna Comparison Page

**Date:** 2026-06-29 15:30  
**Sprint:** SPRINT-0041 (BL-124)  
**Scope:** Comparison cluster #4 — Polonia vs Vienna. **84 pages** (+1).

---

## Summary

Shipped `/confronta/polonia-vs-vienna` with honest both-sides framing (imperial city-break vs multi-city Poland), `FaqJsonLd` (5 Q&A), hub card on `/confronta`, and smoke +1.

**Verification:** `npm run build` ✓ (84 pages) · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **19/19**

---

## New files

| File | Purpose |
|------|---------|
| `src/content/comparison-polonia-vienna.ts` | Content module |
| `src/app/confronta/polonia-vs-vienna/page.tsx` | Comparison page + FAQ JSON-LD |

---

## Updates

| File | Change |
|------|--------|
| `src/lib/comparison-faq-schema.ts` | `poloniaVsViennaFaq` (5 pairs) |
| `src/app/confronta/page.tsx` | 4th hub card + grid layout |
| `src/app/sitemap.ts` | Vienna comparison URL |
| `scripts/smoke.mjs` | `/confronta/polonia-vs-vienna` |
| `management/runbooks/runtime-smoke.md` | 18 → **19** URLs |

---

## Internal links

- Featured routes: Milano/Roma/Venezia/Bologna → Warsaw/Kraków
- Featured destinations: Warsaw, Kraków, Gdańsk guides
- Cross-links to Croazia, Praga, Budapest comparison pages

---

## Constraints respected

- Fair Vienna benchmark — no trash-talk
- Blog #8 on hold, G2 deferred, founder portrait out of scope
