# CEO Directive — Continuous Hardening Sprints

**Date:** 2026-06-29  
**Status:** ACTIVE until founder says **stop**

---

## Directive

Resume product sprints immediately. Goal: **bulletproof platform** — everything must work 100%, zero errors.

- Platform continues sprinting until founder explicitly says **stop**
- Founder `work` loop restored (every 2 minutes)
- G2 env remains deferred; focus is **reliability, lint, build, runtime, trust gates**
- No new content features until hardening arc clears lint + expanded gates

---

## Never idle (added 2026-06-29)

**There must always be work in the pipeline.**

| Rule | Detail |
|------|--------|
| Platform | Always has an active sprint in `implement-current-sprint.md` |
| Queue depth | ≥ 2 future sprints spec'd in `sprint-queue.md` |
| Founder `work` | Closing sprint N **must** issue N+1 to Platform in the same cycle |
| Parallel work | Platform builds N+1 while teams sign off N |
| Review signals | Platform report → trigger `signals/{qa,creative,growth,editorial}/review.md` |
| No standby | Platform STANDBY forbidden while hardening directive is active |

---

## Priority order

| Sprint | Theme | Status |
|--------|-------|--------|
| 0044 | Lint zero + build reliability | Platform ✅ — sign-off pending |
| **0045** | API resilience + error surfaces | **ACTIVE** |
| 0046 | Full URL smoke (84 pages) | Queued |
| 0047 | API route tests | Queued |

---

## Success criteria

| Gate | Target |
|------|--------|
| `npm run build` | exit 0 |
| `npm test` | all pass |
| `npm run check:lint` | **0 errors, 0 warnings** |
| `npm run check:trust` | smoke 19/19+ |
