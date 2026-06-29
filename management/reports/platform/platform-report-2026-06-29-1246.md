# Platform Report — SPRINT-0024 FAQ Schema (Comparison Cluster)

**Date:** 2026-06-29 12:46  
**Sprint:** SPRINT-0024  
**Scope:** FAQPage JSON-LD on 3 comparison pages. **80 pages** (unchanged).

---

## Summary

Added honest `FAQPage` structured data to the confronta cluster — 5 Q&A pairs per page derived from existing comparison copy. Reusable `FaqJsonLd` component mirrors destination FAQ pattern.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **15/15**

---

## Deliverables

| File | Change |
|------|--------|
| `src/lib/comparison-faq-schema.ts` | 5 honest Q&A per comparison + `getComparisonFaqPageJsonLd()` |
| `src/components/seo/faq-json-ld.tsx` | Renders FAQPage JSON-LD |
| `polonia-vs-croazia/page.tsx` | `<FaqJsonLd items={poloniaVsCroaziaFaq} />` |
| `polonia-vs-praga/page.tsx` | `<FaqJsonLd items={poloniaVsPragaFaq} />` |
| `polonia-vs-budapest/page.tsx` | `<FaqJsonLd items={poloniaVsBudapestFaq} />` |

---

## FAQ themes (honest both-sides)

| Page | Sample questions |
|------|------------------|
| Croazia | Mare · costi · cultura · voli · come scegliere |
| Praga | Weekend · costi · più città · natura · voli |
| Budapest | Terme · weekend · varietà · costi · voli |

---

## JSON-LD spot-check

`/confronta/polonia-vs-croazia` built HTML includes `FAQPage` with **5** `Question` entities (e.g. «Conviene la Polonia o la Croazia per il mare?»).

---

## Constraints respected

- No new pages or blog posts
- `/confronta` hub unchanged (no thin aggregate FAQ)
- Answers match editorial honesty bar — no «Polonia sempre migliore»
