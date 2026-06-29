# Platform Report — SPRINT-0023 Article Schema & Blog SEO

**Date:** 2026-06-29 12:35  
**Sprint:** SPRINT-0023  
**Scope:** Article JSON-LD on all 4 blog posts; minor link polish. **80 pages** (unchanged).

---

## Summary

Added reusable `Article` structured data to every blog post via `getArticleJsonLd()` + `<ArticleJsonLd />`. Optional P1 polish: inline Wrocław guide link on Natale post; Palermo post Poznań/Katowice route links in content and `relatedLinks`.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **15/15**

---

## Deliverables

| File | Change |
|------|--------|
| `src/lib/blog-seo.ts` | `getArticleJsonLd(post)` — headline, datePublished, author/publisher, description, mainEntityOfPage |
| `src/components/seo/article-json-ld.tsx` | Renders `<script type="application/ld+json">` |
| 4× `src/app/blog/*/page.tsx` | `<ArticleJsonLd post={post} />` on each post |
| `natale-polonia-2026` | Inline link «guida a Breslavia» → `/destinations/wroclaw` |
| `voli-palermo-polonia-2026` | Poznań + Katowice in body copy, `relatedLinks`, inline phrases |

---

## JSON-LD spot-check

Pillar post built HTML contains three blocks: `Organization`, `WebSite`, **`Article`** with headline *Polonia, Croazia, Praga o Budapest nel 2026?…* and `datePublished` from content module.

---

## Constraints respected

- No new pages or blog posts
- No copy rewrites beyond minor link additions
- Blog velocity paused
