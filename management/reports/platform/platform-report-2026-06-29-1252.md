# Platform Report — SPRINT-0025 Founder Activation Toolkit

**Date:** 2026-06-29 12:52  
**Sprint:** SPRINT-0025  
**Scope:** Founder env checker + activation runbook. **No new user-facing pages.**

---

## Summary

Shipped `npm run check:founder-env` — reports missing GA4, Brevo, and Skyscanner vars by name only (never values). Consolidated activation steps in `management/runbooks/founder-activation.md`. Linked runbooks from dashboard.

**Verification:** `check:founder-env` ✓ (exits 1 locally — 4 vars missing, as expected) · `check:trust` ✓ · smoke **15/15**

---

## Deliverables

| File | Change |
|------|--------|
| `scripts/check-founder-env.mjs` | Loads `.env.local` / `.env`; P0 checklist; LIVE_NEWSLETTER warnings |
| `package.json` | `"check:founder-env"` script |
| `management/runbooks/founder-activation.md` | GA4 · Brevo · Skyscanner · UptimeRobot · legal · deploy |
| `management/dashboard/status.md` | Runbooks reference + env check command |

---

## Env checker behaviour

- **P0 required:** `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `BREVO_API_KEY`, `BREVO_LIST_ID`, `SKYSCANNER_AFFILIATE_ID` (or `NEXT_PUBLIC_SKYSCANNER_AFFILIATE_ID`)
- **Warn:** `NEXT_PUBLIC_LIVE_NEWSLETTER=true` without Brevo keys
- **Exit 1** with named missing list; **never logs secret values**

---

## Constraints respected

- No new product features or pages
- Founder sets secrets in hosting / `.env.local`
