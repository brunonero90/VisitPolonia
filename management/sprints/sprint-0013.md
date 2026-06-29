# Sprint 0013 — Funnel Reliability & CI Smoke

**Sprint Number:** 0013  
**Status:** COMPLETE — **LAUNCH-CLEARED**  
**Start:** 2026-06-29  
**End:** 2026-06-29

---

## Sprint Title

**Funnel Reliability — Runtime Smoke & ADR-020 Enforcement**

---

## Outcome

`npm run smoke` asserts HTTP 200 on 8 money URLs. ADR-020 runbook shipped. `/flights` hub cross-links to both comparison pages.

**Verification:** `npm run build` ✓ · `npm run smoke` 8/8 ✓ · `npm test` 8/8 ✓

---

## Sign-off

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | Approved |
| Growth | Cleared |
| Editorial | APPROVED |

---

## Reports

- `management/reports/platform/platform-report-2026-06-29-0928.md`
- `management/reports/qa/qa-report-2026-06-29-0940.md`
- `management/reports/creative/creative-report-2026-06-29-0939.md`
- `management/reports/growth/growth-report-2026-06-29-0939.md`
- `management/reports/editorial/editorial-report-2026-06-29-0935.md`

---

## Founder ops

- Configure UptimeRobot per `management/runbooks/runtime-smoke.md`
- Run `SMOKE_BASE_URL=https://visitpolonia.it npm run smoke` after deploy
- `npm run build && npm run smoke` before every deploy

---

## Deferred

- Polonia vs Budapest → SPRINT-0014
- `/confronta` hub → backlog
