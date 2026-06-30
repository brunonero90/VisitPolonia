# Platform Report — SPRINT-0031 Wave-3 Route Editorial Depth

**Date:** 2026-06-29 13:54  
**Sprint:** SPRINT-0031  
**Scope:** 12 wave-3 route editorials. **82 pages** (unchanged).

---

## Summary

Enriched 12 northern-hub secondary destinations in `route-editorial.ts` — Milano, Roma, Bologna, Venezia × (Wrocław, Poznań, Katowice). **36/48 routes** (75%) now have unique copy. Origin audit: PMO only in `palermo-*` keys; KTW→Cracovia ~1h honesty on all Katowice routes.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17**

---

## Routes added

`milano-wroclaw`, `milano-poznan`, `milano-katowice`, `roma-wroclaw`, `roma-poznan`, `roma-katowice`, `bologna-wroclaw`, `bologna-poznan`, `bologna-katowice`, `venezia-wroclaw`, `venezia-poznan`, `venezia-katowice`

---

## Coverage

| Metric | Before | After |
|--------|--------|-------|
| Enriched routes | 24/48 | **36/48** (75%) |

---

## Origin audit

- PMO: `palermo-warsaw`, `palermo-wroclaw` only ✓
- No PMO in Napoli/Milano/Roma/Bologna/Venezia keys ✓
