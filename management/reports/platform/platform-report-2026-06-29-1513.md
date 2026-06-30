# Platform Report — SPRINT-0039 Blog Post #7 (Weekend Zakopane)

**Date:** 2026-06-29 15:13  
**Sprint:** SPRINT-0039  
**Scope:** Blog post #7, hub registration, smoke +1. **83 pages** (+1).

---

## Summary

Shipped `/blog/weekend-zakopane-2026` — Tatra weekend cost guide with honest KTW/KRK access framing, Kasprowy funivia, terme, and oscypek copy. Added to `BLOG_WEEKEND_COST_SLUGS` (now 4 posts). Smoke matrix expanded to **18/18**.

**Verification:** `npm run build` ✓ (83 pages) · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **18/18**

---

## New files

| File | Purpose |
|------|---------|
| `src/content/blog/weekend-zakopane-2026.ts` | Post content + related links |
| `src/app/blog/weekend-zakopane-2026/page.tsx` | Route, metadata, `ArticleJsonLd`, inline links |

---

## Updates

| File | Change |
|------|--------|
| `src/content/blog/index.ts` | Register post; add slug to `BLOG_WEEKEND_COST_SLUGS` |
| `src/app/sitemap.ts` | New blog URL |
| `scripts/smoke.mjs` | Blog post #7 check |
| `management/runbooks/runtime-smoke.md` | 17 → **18** URLs |

---

## Internal links (acceptance)

| Target | Count |
|--------|-------|
| `/destinations/zakopane` | ✓ inline + related |
| `/voli/milano/katowice` | ✓ |
| `/voli/roma/katowice` | ✓ |
| Weekend cluster (Kraków, Varsavia, Danzica) | ✓ related links |
| Budget calculator | ✓ |

---

## Content notes

- No «sempre €X» — indicative ranges with disclaimer
- KTW access honesty (2h transfer to Zakopane)
- Oscypek section aligns with DEF-VIS-006 imagery on guide

---

## Constraints respected

- No founder portrait, G2 env, or Vienna comparison
- Reused existing blog page pattern + `ArticleJsonLd`
