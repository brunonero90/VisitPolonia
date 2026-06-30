# Sprint Pipeline — Never Idle

**Last updated:** 2026-06-29  
**Rule:** There must **always** be active work for every team. No standby gaps.

---

## Pipeline state

| Role | Now | Next | Queue |
|------|-----|------|-------|
| **Platform** | SPRINT-0045 (implementing) | 0046 | 0047 |
| **QA** | Review SPRINT-0044 | Review 0045 when filed | — |
| **Creative** | Review SPRINT-0044 | Review 0045 when filed | — |
| **Growth** | Review SPRINT-0044 | Review 0045 when filed | — |
| **Editorial** | Review SPRINT-0044 | Review 0045 when filed | — |
| **Founder** | Close 0044 when signals arrive | Groom queue | — |

---

## Operating rules

1. **Platform never waits** — when Platform finishes sprint N, `implement-current-sprint.md` must already point to sprint N+1 (or be updated same hour).
2. **Founder closes + issues in one cycle** — closing sprint N always issues N+1 to Platform in the same `work` pass.
3. **Queue depth ≥ 2** — `sprint-queue.md` always lists at least the next two sprint specs before the active one ends.
4. **Parallel sign-off** — team reviews of sprint N run **while** Platform builds N+1. Sign-off lag must not block Platform.
5. **Review signals** — when Platform files a report, Founder (or Platform in report) triggers `management/signals/{qa,creative,growth,editorial}/review.md`.
6. **Stop only on founder `stop`** — until then, hardening arc continues 0045 → 0046 → 0047 → …

---

## Sprint queue

| Sprint | Title | Status |
|--------|-------|--------|
| 0044 | Lint zero & build reliability | Platform ✅ — team sign-off pending |
| **0045** | API resilience & error surfaces | **ACTIVE — Platform** |
| 0046 | Full URL smoke (84 pages) | Queued |
| 0047 | API route tests + coverage | Queued |

Specs: `sprint-0044.md` … `sprint-0047.md`
