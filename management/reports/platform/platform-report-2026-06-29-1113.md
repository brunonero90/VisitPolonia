# Platform Report — SPRINT-0017 Guide & Trust Copy Integrity

**Date:** 2026-06-29 11:13  
**Sprint:** SPRINT-0017 (P0 — post-audit copy pass)  
**Scope:** Editorial Critical/Major fixes + Malta Lake image key. No new pages.

---

## Summary

Fixed 3 editorial Critical defects, 4 Major copy issues, 1 geographic image misassignment, and 3 P2 quick wins. Homepage and destination guides now align with SPRINT-0009 honesty standards.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · grep guard 0 forbidden strings

---

## Defects fixed

| ID | Fix |
|----|-----|
| DEF-E001 | «trombone» → «tromba» (Kraków hejnał) |
| DEF-E002 | «risoerto» → «risorto» (Varsavia hero) |
| DEF-E003 | «Food lovers» → «Amanti del cibo» |
| DEF-E004 | «billy goats» → «caprette del municipio (Koziołki)» |
| DEF-E005 | Softened `why-poland.tsx` superlatives and unverified € claims |
| DEF-E006 | `featured-in.tsx` — Italian eyebrow + honest headline |
| DEF-E009 | Gdańsk — Motława/mercato language (not «lungomare» for Długi Targ) |
| DEF-VIS-002 | Malta Lake — `masuriaAerial` → `poznanCytadela` |
| DEF-E012 | «Intelligence voli» → «Analisi voli» |
| DEF-E013 | «Travel blog» → «Blog di viaggio» |
| DEF-E017 | Comparison pages — «Torna a tutti i confronti» → `/confronta` |

---

## Files changed

- `src/content/destination-guides.ts`
- `src/content/destinations.ts`
- `src/content/images.ts`
- `src/content/trust.ts`
- `src/components/destination/quick-facts.tsx`
- `src/components/sections/why-poland.tsx`
- `src/components/sections/features.tsx`
- `src/components/trust/featured-in.tsx`
- `src/app/confronta/polonia-vs-{croazia,praga,budapest}/page.tsx`

---

## Grep guard

Zero matches for: `trombone`, `risoerto`, `Food lovers`, `billy goats`

---

## Out of scope (unchanged)

- Founder portrait (DEF-VIS-001)
- Oscypek photography (DEF-VIS-006)
- Affiliate/routing logic
