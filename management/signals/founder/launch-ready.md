# Launch Ready — Founder Handoff

**Date:** 2026-06-29  
**Sprint:** SPRINT-0043 — Pre-Launch Verification  
**Platform status:** Standby until founder go-live signal

---

## Product complete

| Metric | Status |
|--------|--------|
| Indexable pages | **84** |
| Blog posts | **7** (+ hub) |
| Comparison pages | **4** (Croazia, Praga, Budapest, Vienna) |
| `/voli/*` launch routes | **48/48** |
| Destination guides | **6** (unique attraction imagery) |
| `npm run build` | ✅ PASS |
| `npm test` | ✅ 8/8 |
| `npm run check:trust` | ✅ PASS |
| Smoke matrix | ✅ **19/19** |
| Links crawled | 72 pages, 0 broken |
| Affiliates | 48/48 mappings OK |

Product arc SPRINT-0001 → 0042 is **complete**. Platform enters standby — no new features until founder signals go-live.

---

## Founder actions before go-live

### ⏸️ Portrait — `/chi-siamo` (DEF-VIS-001)

Replace placeholder founder imagery on the Chi siamo page with an authentic portrait. Creative P0 — not blocking automated gates, but trust gap for paid traffic.

### ⏸️ G2 env — revenue switches

`npm run check:founder-env` currently **exits 1** (expected locally):

| Variable | Status |
|----------|--------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ❌ missing |
| `BREVO_API_KEY` | ❌ missing |
| `BREVO_LIST_ID` | ❌ missing |
| `SKYSCANNER_AFFILIATE_ID` | ❌ missing |

**When you say go-live:** set vars in hosting dashboard (or `.env.local`), follow `management/runbooks/founder-activation.md`, re-run:

```bash
npm run build && npm test && npm run check:trust && npm run check:founder-env
```

Target: `check:founder-env` → exit **0** in production.

See also: `management/signals/founder/g2-activation.md`, `management/signals/founder/g2-deferred.md`.

---

## Deploy checklist (founder)

1. [ ] Portrait on `/chi-siamo` (optional but recommended)
2. [ ] Set 4 P0 env vars in hosting
3. [ ] `check:founder-env` → exit 0
4. [ ] `check:trust` → smoke 19/19 on production URL
5. [ ] UptimeRobot monitors per `management/runbooks/runtime-smoke.md`
6. [ ] Legal review cleared for paid traffic

---

## What teams are waiting on

QA, Creative, Editorial, and Growth have signed off the product arc. **Revenue remains €0** until G2 env passes. Blog #8 and new features are on hold per roadmap.

---

*Founder test: Is it clear what you must do before flipping the site live? — Product gates green; portrait + G2 env are the remaining founder-owned items.*
