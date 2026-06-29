# Platform Report — SPRINT-0009 Founder Trust & Identity

**Date:** 2026-06-26 14:18  
**Sprint:** SPRINT-0009 (P0)  
**Scope:** Chi siamo page + trust copy cleanup.

---

## Summary

Shipped `/chi-siamo` with founder story, affiliate honesty, and editorial standards. Removed unverified metrics, overclaim meta copy, newsletter overclaim, comparison placeholder, and testimonial star ratings.

**Verification:** `npm run build` ✓ (70 pages) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Chi siamo

| File | Purpose |
|------|---------|
| `src/content/founder-story.ts` | Copy module |
| `src/app/chi-siamo/page.tsx` | Page + metadata |

**Sections:** Perché esiste · Chi scrive · Come guadagna · Standard editoriali · Contatti/legal

**Footer:** `/chi-siamo` linked in Azienda; servizi updated with budget + confronta tools

---

## Trust copy changes

| File | Before | After |
|------|--------|-------|
| `site-metrics.ts` | 4.9 rating, 12k users, 6 inflated stats | 4 factual stats only (6 guide, 48 rotte, 2 strumenti, 4 legal) |
| `site-metrics.ts` | `SITE_METRICS` placeholder object | Removed entirely |
| `config/site.ts` meta | «hotel… luoghi incredibili» | Honest editorial description, no hotel promise |
| `hero.tsx` | «luoghi incredibili» | «luoghi da esplorare» |
| `trust.ts` newsletter | «Ogni settimana… nella tua inbox» | «aggiornamenti editoriali quando disponibili» |
| `comparison-polonia-croazia.ts` | «(link in fondo alla pagina)» | Natural copy + inline link to calculator |
| `testimonials.tsx` | 5-star display on illustrative examples | Stars removed (disclaimer retained) |
| `stats-counters.tsx` | «community cresce» | «Cifre verificabili sul contenuto pubblicato» |

---

## Runtime verification (`next start`)

| URL | Status | Check |
|-----|--------|-------|
| `/chi-siamo` | **200** | affiliate disclosure present |
| `/confronta/polonia-vs-croazia` | **200** | no placeholder text |
| `/` | **200** | no «12.000» user count |
| `/flights` | **200** | regression |
| `/sitemap.xml` | **200** | `/chi-siamo` present |

---

## Constraints honored

- No fake team photos or credentials
- No email gate
- Route/tool/affiliate functionality unchanged
