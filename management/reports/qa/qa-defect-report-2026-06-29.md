# QA Defect Report — Excellence Audit

**Date:** 2026-06-29  
**Sprint:** SPRINT-0016  
**Auditor:** Platform (automated) + QA signal scope

---

## Summary

| Severity | Found | Fixed | Open |
|----------|-------|-------|------|
| **Critical** | 1 | 1 | **0** |
| Major | 0 | — | 0 |
| Minor | 0 | — | 0 |

---

## Critical defects

### DEF-001 — Palermo affiliate mapped to Palma de Mallorca

| Field | Value |
|-------|-------|
| **Severity** | Critical |
| **Status** | **Fixed** |
| **File** | `src/lib/affiliates/skyscanner.ts` |
| **Issue** | `palermo: "palm"` sent users to Palma (PMI), not Palermo (PMO) |
| **Fix** | Changed to `palermo: "pale"` |
| **Verified by** | `npm run check:affiliates` (static + HTML spot-check on palermo routes) |

---

## Automated verification (post-fix)

| Check | Result |
|-------|--------|
| `check:links` | 67 pages, 55 unique links, 0 broken |
| `check:routes` | 48/48 HTTP 200 + city names |
| `check:affiliates` | 48 mappings + HTML spot-check OK |
| `smoke` | 10/10 |

---

## Manual audit backlog (other teams)

QA/Creative/Editorial/Growth manual reports remain open per excellence-audit signals. Platform automation covers links, routes, affiliates, and smoke — not calculator bounds, email APIs, or visual integrity.

---

## Status

**PASS** — Zero open Critical defects on automated trust gate.
