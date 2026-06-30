# Sprint 0026 — G2 Revenue Activation (Founder)

**Sprint Number:** 0026  
**Status:** SUPERSEDED — ON HOLD (ADR-063)  
**Owner:** **Founder** (not Platform)  
**Start:** 2026-06-29  
**End:** 2026-06-25 — deferred; resumed at Founder go-live

---

## Sprint Title

**Flip the Revenue Switches**

---

## Business Goal

Pass **G2 Revenue** — `npm run check:founder-env` exits 0 in production hosting, with Brevo automations tested and legal cleared for paid traffic.

**Platform sprints paused.** Product is complete at 80 URLs.

---

## Founder checklist (sequential)

| # | Task | Runbook |
|---|------|---------|
| 1 | `npm run check:founder-env` — baseline | §0 |
| 2 | GA4 property + `affiliate_click` conversion | §1 |
| 3 | Brevo API + list + test 3 capture paths | §2 |
| 4 | Brevo welcome automations (budget + trip) — **Editorial sign-off** | §2 |
| 5 | `NEXT_PUBLIC_LIVE_NEWSLETTER=true` — only after #4 | §2 |
| 6 | Skyscanner ID + Palermo click test (`pale`) | §3 |
| 7 | UptimeRobot — 5 URLs | §4 |
| 8 | Legal counsel — privacy/terms | §5 |
| 9 | Deploy: `build && test && check:trust && check:founder-env` | §6 |
| 10 | Production smoke + GSC indexing | §7–8 |
| 11 | Distribution — Pinterest, outreach | §9 |

**Runbook:** `management/runbooks/founder-activation.md`

---

## Team status

| Team | Role |
|------|------|
| Platform | **Idle** — monitor only |
| Growth | Distribution prep (Pinterest, blogger list) — optional |
| Editorial | Review Brevo templates before live flip |
| Creative | Portrait `/chi-siamo` — parallel P0 |
| QA | Re-verify after founder deploy |

---

## Definition of done

- [ ] `check:founder-env` → exit 0 in production
- [ ] First GA4 events visible
- [ ] Brevo test email received
- [ ] UptimeRobot green
- [ ] Legal sign-off for paid ads

---

## Queued after G2

- Blog post #5 (month-2 calendar)
- Wave-2 route editorial
- Vienna comparison (analytics-gated)

---

*Founder test:*  
Does `npm run check:founder-env` show all green? — Target: yes in production.
