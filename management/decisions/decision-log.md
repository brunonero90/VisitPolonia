# VisitPolonia Decision Log

---

## ADR-015 through ADR-040

See prior entries (SPRINT-0003–0015 sequencing).

---

## ADR-041: CEO Strategic Directive — Phase Product Excellence & Trust

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

After 15 sprints of growth velocity (routes, tools, capture, comparisons, hub), CEO directs a phase change. Primary objective is **confidence**, not feature velocity.

### Decision

1. Enter phase **Product Excellence & Trust**.
2. Adopt new founder question: *What existing experience could cause a visitor to lose trust?*
3. Launch **Excellence Audit Program** across all teams.
4. **No new feature work** until Critical defects cleared.
5. Platform builds automated verification (link, route, affiliate validators).
6. Decision priority reaffirmed: **Trust → Product Quality → Emotional Impact → UX → Growth → Revenue**.

### Paused

- Blog pillar
- Vienna comparison
- Wave-2 editorial
- Paid traffic (also requires founder checklist)

---

## ADR-042: SPRINT-0016 — Excellence Audit (not blog)

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

- SPRINT-0015 hub **COMPLETE** — G8c achieved, smoke 10/10, 75 URLs.
- Growth recommended blog as next sprint — **superseded by CEO directive**.
- Palermo/Palma-class mapping risk cited as trust failure example.

### Options

1. SPRINT-0016 = Excellence Audit Program (4 reports + automation)
2. SPRINT-0016 = Blog pillar (pre-directive plan)
3. Founder activation only — no platform sprint

### Decision

**Option 1** — **Excellence Audit** as SPRINT-0016.

Introduce **Gate G10 — Founder Trust**: Critical defects = 0, four integrity reports, `check:trust` green.

### Team deliverables

| Team | Report |
|------|--------|
| QA | Defect report (Critical/Major/Minor) |
| Creative | Visual Integrity Report |
| Editorial | Editorial Integrity Report |
| Growth | Revenue Integrity Report |
| Platform | `check:links`, `check:routes`, `check:affiliates`, `check:trust` |

### SPRINT-0015 closure

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | Approved — highlight |
| Growth | Cleared |
| Editorial | APPROVED |

---

## ADR-039: SPRINT-0014 — launch-cleared

(See prior — comparison trilogy complete.)

---

## ADR-043: SPRINT-0016 — conditional complete, G10a achieved

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

Four integrity reports filed. Platform shipped `check:trust`. DEF-001 Palermo→Palma fixed.

### Decision

- Mark SPRINT-0016 **COMPLETE — CONDITIONAL**.
- **G10a Engineering Trust:** ✅ — links, routes, affiliates, smoke, APIs.
- **G10b Editorial Trust:** ❌ — 3 Critical copy defects (DEF-E001–E003).
- **G10c Visual Trust:** ❌ — founder portrait (founder asset); Malta Lake Major.
- Pre-deploy gate: `npm run build && npm run check:trust`.

### Team verdicts

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | Approved w/ conditions |
| Growth | **PASS** |
| Editorial | Engineering approved; 3 Critical open |

---

## ADR-044: SPRINT-0017 — Guide & Trust Copy Integrity

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

Editorial scored 7.5/10. Critical copy errors block paid acquisition. Portrait requires shoot — not platform sprint.

### Options

1. SPRINT-0017 = editorial Critical + Major copy pass + Malta Lake image
2. SPRINT-0017 = blog pillar
3. SPRINT-0017 = visual asset sprint (blocked on photography)

### Decision

**Option 1** — fix DEF-E001–E006, E009, DEF-VIS-002. No new pages.

Portrait and oscypek remain founder/Creative backlog. Blog paused until G10b clears.

### Rationale

Principle #1 Trust. Copy errors fixable in hours; portrait is not.

---

## ADR-045: SPRINT-0017 — launch-cleared, G10b achieved

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

SPRINT-0017 fixed 11 editorial/visual copy defects. Editorial Critical = 0. `check:trust` passes.

### Decision

- Mark SPRINT-0017 **COMPLETE — LAUNCH-CLEARED**.
- **G10b Editorial Trust:** ✅
- Creative conditions remain: Gdańsk alt-text lag, Malta asset deferred.
- Portrait (DEF-VIS-001) stays founder P0 — not a platform blocker for organic growth.

### Team verdicts

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | Approved w/ conditions |
| Growth | Cleared |
| Editorial | **APPROVED** |

---

## ADR-046: SPRINT-0018 — Trust Polish before blog

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Context

Critical defects cleared. Growth recommends distribution. Creative flags Gdańsk «lungomare» in image alts — trust inconsistency.

### Options

1. SPRINT-0018 = Trust Polish (Gdańsk alts + homepage minors)
2. SPRINT-0018 = Blog pillar immediately
3. Pause all platform sprints — founder activation only

### Decision

**Option 1** — one final trust polish sprint. **Blog → SPRINT-0019.**

### Rationale

Principle #1 Trust. Close Creative conditions from 0017 before content expansion resumes.

---

## ADR-047: SPRINT-0018 — launch-cleared, trust arc complete

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Decision

- Mark SPRINT-0018 **COMPLETE — LAUNCH-CLEARED**.
- Creative conditions from 0017 **closed**.
- **Phase → Distribution.** Product/trust arc (0016–0018) complete.
- G10 product trust achieved; portrait remains founder P0 for visual luxury.

### Team verdicts

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | **Approved** |
| Growth | Cleared |
| Editorial | **APPROVED** |

---

## ADR-048: SPRINT-0019 — Blog Pillar Launch

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Decision

**SPRINT-0019 = Blog pillar** — `/blog` + «Polonia, Croazia, Praga o Budapest 2026» funneling to `/confronta` + calculator. Fix `#blog` nav.

Wave-2 route editorial → after 0019. Paid ads still require legal + founder checklist.

---

## ADR-049: SPRINT-0019 — launch-cleared, G11 started

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Decision

- Mark SPRINT-0019 **COMPLETE — LAUNCH-CLEARED**.
- **G11 Content velocity:** started (pillar live).
- Blog canonical for outreach: pillar URL + `/confronta`.

### Team verdicts

| Team | Verdict |
|------|---------|
| Platform | Delivered |
| QA | **PASS** |
| Creative | Approved — highlight |
| Growth | Cleared |
| Editorial | **APPROVED** |

---

## ADR-050: SPRINT-0020 — Blog #2 Kraków weekend

**Date:** 2026-06-29  
**Status:** accepted  
**Domain:** founder

### Decision

**SPRINT-0020** = single-angle blog post (Kraków weekend cost) per Growth/Creative guidance. Not comparison rehash.

Palermo routes post → 0021. Article schema → optional in 0020.

---

## ADR-051: SPRINT-0020 — launch-cleared

**Date:** 2026-06-29  
**Status:** accepted  

- SPRINT-0020 **COMPLETE**. Blog #2 Kraków weekend live. 78 pages, smoke 13/13.
- All teams **PASS**.

---

## ADR-052: SPRINT-0021 — Blog #3 Palermo routes

**Date:** 2026-06-29  
**Status:** accepted  

**SPRINT-0021** = Palermo → Poland blog post. Leverages DEF-001. Natale → 0022.

---

## ADR-053: SPRINT-0021 — launch-cleared

**Date:** 2026-06-29  
**Status:** accepted  

SPRINT-0021 **COMPLETE**. Palermo blog live. 79 pages, smoke 14/14. DEF-001 intact.

---

## ADR-054: SPRINT-0022 — Blog #4 Natale Polonia

**Date:** 2026-06-29  
**Status:** accepted  

**SPRINT-0022** = seasonal Christmas markets post. Completes G11 month-1 target (4 posts).

---

## ADR-055: SPRINT-0022 — launch-cleared, G11 complete

**Date:** 2026-06-29  
**Status:** accepted  

- SPRINT-0022 **COMPLETE**. Natale blog live. 80 pages, smoke 15/15.
- **G11 Month-1 blog velocity: 4/4 achieved.**

---

## ADR-056: SPRINT-0023 — Article schema (pause blog #5)

**Date:** 2026-06-29  
**Status:** accepted  

Creative + Growth: pause new blog posts after month-1. **SPRINT-0023** = Article JSON-LD on 4 posts only. Founder activation becomes primary parallel track.

---

## ADR-057: SPRINT-0023 — launch-cleared

**Date:** 2026-06-29  
**Status:** accepted  

Article JSON-LD on 4 blog posts. Link polish. All teams PASS.

---

## ADR-058: SPRINT-0024 — FAQ schema (comparisons)

**Date:** 2026-06-29  
**Status:** accepted  

**SPRINT-0024** = FAQPage on 3 comparison pages. SEO polish arc continues. Blog paused. Founder activation parallel P0.

---

## ADR-059: SPRINT-0024 — launch-cleared, G12 complete

**Date:** 2026-06-29  
**Status:** accepted  

FAQPage on 3 comparisons. SEO infrastructure arc complete. All teams PASS.

---

## ADR-060: SPRINT-0025 — Founder Activation Toolkit (not blog #5)

**Date:** 2026-06-29  
**Status:** accepted  

Product build complete at 80 URLs. **G2 blocked on founder env.** SPRINT-0025 = `check:founder-env` + activation runbook. No new pages until G2 progresses.

---

## Pending decisions

| Topic | Decide by |
|-------|-----------|
| SPRINT-0026 content | After G2 partial |
| Paid ads | Legal + founder checklist |
