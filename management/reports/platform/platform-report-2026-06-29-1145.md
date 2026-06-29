# Platform Report — SPRINT-0020 Blog Post #2 Kraków Weekend

**Date:** 2026-06-29 11:45  
**Sprint:** SPRINT-0020  
**Scope:** Second blog post — weekend Kraków cost guide. 77 → **78** pages.

---

## Summary

Shipped `/blog/weekend-krakow-2026` — honest cost breakdown (voli, alloggio, cibo, attrazioni, totale) funneling to calculator, Milano–Cracovia route, and Kraków guide.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **13/13**

---

## Deliverables

| URL | Content |
|-----|---------|
| `/blog/weekend-krakow-2026` | `weekend-krakow-2026.ts` + page |
| `/blog` | Lists 2 posts (newest first) |

**Funnel:** calculator · Voli da Milano a Cracovia · Guida Cracovia · pillar cross-link

---

## Refactor

- `src/content/blog/types.ts` — shared blog types
- `index.ts` — merges both posts

---

## Smoke

13/13 including new blog post URL
