# Platform Report — SPRINT-0030 Trust Hotfix (DEF-E008)

**Date:** 2026-06-29 13:47  
**Sprint:** SPRINT-0030  
**Scope:** Fix `napoli-wroclaw` airport copy. **82 pages** (unchanged).

---

## Summary

Resolved **DEF-E008**: `napoli-wroclaw` `whyThisRoute` incorrectly referenced **PMO** (Palermo) — replaced with **Capodichino**. Grep audit: PMO only in `palermo-*` keys; no PMO in Napoli-origin routes.

**Verification:** `npm run build` ✓ · `npm test` 8/8 ✓ · `check:trust` ✓ · smoke **17/17** · built `/voli/napoli/wroclaw` contains Capodichino, not PMO

---

## Change

| Key | Fix |
|-----|-----|
| `napoli-wroclaw` | «coincidenza comoda da PMO» → «da Capodichino» |

---

## Audit

- Napoli keys (`napoli-krakow`, `napoli-warsaw`, `napoli-gdansk`, `napoli-wroclaw`, `napoli-poznan`, `napoli-katowice`): **0 PMO**
- Palermo keys: PMO retained (correct origin)
