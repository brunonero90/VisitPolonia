# Sprint Pipeline - Never Idle

**Last updated:** 2026-07-08
**Rule:** There must **always** be active work for every team. No standby gaps.

---

## Pipeline state

| Role | Now | Next | Queue |
|------|-----|------|-------|
| **Platform** | SPRINT-0110 (implementing) | Groom 0111 | Groom 0112 |
| **QA** | Review SPRINT-0109 | Review 0110 when filed | - |
| **Creative** | Review SPRINT-0109 | Review 0110 when filed | - |
| **Growth** | Review SPRINT-0109 | Review 0110 when filed | - |
| **Editorial** | Review SPRINT-0109 | Review 0110 when filed | - |
| **Founder** | Close 0109 when signals arrive | Groom queue | - |

---

## Operating rules

1. **Platform never waits** - when Platform finishes sprint N, `implement-current-sprint.md` must already point to sprint N+1 (or be updated same hour).
2. **Founder closes + issues in one cycle** - closing sprint N always issues N+1 to Platform in the same `work` pass.
3. **Queue depth >= 2** - `sprint-queue.md` always lists at least the next two sprint specs before the active one ends.
4. **Parallel sign-off** - team reviews of sprint N run **while** Platform builds N+1. Sign-off lag must not block Platform.
5. **Review signals** - when Platform files a report, Founder (or Platform in report) triggers `management/signals/{qa,creative,growth,editorial}/review.md`.
6. **Stop only on founder `stop`** - until then, hardening arc continues 0110 -> 0111 -> 0112 -> ...

---

## Sprint queue

| Sprint | Title | Status |
|--------|-------|--------|
| 0045 | API resilience & error surfaces | Platform complete |
| 0046 | Full URL smoke matrix | Platform complete |
| 0047 | API route tests + coverage | Platform complete |
| 0048 | Accessibility & conversion QA sweep | Platform complete |
| 0049 | Performance & metadata hardening | Platform complete |
| 0050 | Content encoding & copy polish | Platform complete |
| 0051 | Analytics & event hygiene | Platform complete - team sign-off pending |
| 0052 | Client state & hydration hardening | Platform complete - team sign-off pending |
| 0053 | Interaction polish & recovery states | Platform complete - team sign-off pending |
| 0054 | Mobile layout & touch polish | Platform complete - team sign-off pending |
| 0055 | Structured data & search snippets | Platform complete - team sign-off pending |
| 0056 | Internal links & CTA continuity | Platform complete - team sign-off pending |
| 0057 | Visual density & overflow sweep | Platform complete - team sign-off pending |
| 0058 | Form microcopy & trust signals | Platform complete - team sign-off pending |
| 0059 | Route page content hierarchy | Platform complete - team sign-off pending |
| 0060 | Error copy & empty states | Platform complete - team sign-off pending |
| 0061 | Accessibility labels & focus polish | Platform complete - team sign-off pending |
| 0062 | Performance hints & image priority | Platform complete - team sign-off pending |
| 0063 | Motion budget & reduced-motion polish | Platform complete - team sign-off pending |
| 0064 | Dialog focus & overlay keyboard polish | Platform complete - team sign-off pending |
| 0065 | Mobile navigation keyboard polish | Platform complete - team sign-off pending |
| 0066 | Cookie consent focus & semantics | Platform complete - team sign-off pending |
| 0067 | Interactive map keyboard semantics | Platform complete - team sign-off pending |
| 0068 | Form live status announcements | Platform complete - team sign-off pending |
| 0069 | Budget result semantics | Platform complete - team sign-off pending |
| 0070 | Comparison page semantics | Platform complete - team sign-off pending |
| 0071 | Blog article semantics | Platform complete - team sign-off pending |
| 0072 | Destination guide wayfinding | Platform complete - team sign-off pending |
| 0073 | Search and discovery clarity | Platform complete - team sign-off pending |
| 0074 | Form conversion polish | Platform complete - team sign-off pending |
| 0075 | Checkout-free trust polish | Platform complete - team sign-off pending |
| 0076 | Route confidence polish | Platform complete - team sign-off pending |
| 0077 | Trust crawl assertions | Platform complete - team sign-off pending |
| 0078 | Mobile route polish | Platform complete - team sign-off pending |
| 0079 | Planner resilience assertions | Platform complete - team sign-off pending |
| 0080 | Destination mobile scan polish | Platform complete - team sign-off pending |
| 0081 | Trust disclosure consistency sweep | Platform complete - team sign-off pending |
| 0082 | Planner handoff polish | Platform complete - team sign-off pending |
| 0083 | Route CTA regression assertions | Platform complete - team sign-off pending |
| 0084 | Destination trust crawl assertions | Platform complete - team sign-off pending |
| 0085 | Planner result action polish | Platform complete - team sign-off pending |
| 0086 | Email capture trust alignment | Platform complete - team sign-off pending |
| 0087 | Search results trust polish | Platform complete - team sign-off pending |
| 0088 | Comparison CTA trust polish | Platform complete - team sign-off pending |
| 0089 | Route drawer partner handoff polish | Platform complete - team sign-off pending |
| 0090 | Budget form handoff polish | Platform complete - team sign-off pending |
| 0091 | Blog CTA trust polish | Platform complete - team sign-off pending |
| 0092 | Footer trust link polish | Platform complete - team sign-off pending |
| 0093 | Legal pages trust polish | Platform complete - team sign-off pending |
| 0094 | Error surface trust polish | Platform complete - team sign-off pending |
| 0095 | Analytics consent trust polish | Platform complete - team sign-off pending |
| 0096 | Form error privacy polish | Platform complete - team sign-off pending |
| 0097 | Privacy link wayfinding polish | Platform complete - team sign-off pending |
| 0098 | Newsletter preference trust polish | Platform complete - team sign-off pending |
| 0099 | Cookie consent reset polish | Platform complete - team sign-off pending |
| 0100 | Partner handoff consent polish | Platform complete - team sign-off pending |
| 0101 | Email source attribution polish | Platform complete - team sign-off pending |
| 0102 | Consent event lifecycle polish | Platform complete - team sign-off pending |
| 0103 | Form payload expectation polish | Platform complete - team sign-off pending |
| 0104 | Privacy page email context polish | Platform complete - team sign-off pending |
| 0105 | Form privacy regression polish | Platform complete - team sign-off pending |
| 0106 | Email provider disclosure polish | Platform complete - team sign-off pending |
| 0107 | Consent copy cross-link polish | Platform complete - team sign-off pending |
| 0108 | Analytics payload audit polish | Platform complete - team sign-off pending |
| 0109 | Legal provider context polish | Platform complete - team sign-off pending |
| **0110** | Consent route assertion polish | **ACTIVE - Platform** |
| 0111 | Form analytics privacy copy polish | Needs grooming |
| 0112 | Legal provider route assertion polish | Needs grooming |

Specs: `sprint-0045.md` ... `sprint-0112.md`
