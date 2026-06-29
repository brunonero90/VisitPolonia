# Revenue Integrity Report — Excellence Audit

**Date:** 2026-06-29  
**Sprint:** SPRINT-0016

---

## Summary

| Severity | Found | Fixed | Open |
|----------|-------|-------|------|
| **Critical** | 1 | 1 | **0** |

---

## Critical: Palermo → Palma mapping (DEF-001)

**Impact:** All 6 `/voli/palermo/*` pages linked to Skyscanner searches from Palma de Mallorca instead of Palermo. Lost commission + trust destruction for Sicilian users.

**Root cause:** `SKYSCANNER_ORIGIN.palermo = "palm"` in `skyscanner.ts`

**Fix:** `palermo: "pale"` (Skyscanner slug for Palermo PMO)

**Prevention:** `npm run check:affiliates` — forbidden mapping `palermo → palm` enforced in `scripts/lib/trust-utils.mjs`

---

## Verification

- [x] 48 route static mappings validated
- [x] HTML affiliate URLs spot-checked on palermo, milano, napoli routes
- [x] Homepage cards — no affiliate leakage (policy maintained)
- [x] `check:trust` passes

---

## Status

**PASS** on revenue-critical affiliate mapping.
