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

## ADR-061: SPRINT-0025 — launch-cleared, G13 product build complete

**Date:** 2026-06-29  
**Status:** accepted  

`check:founder-env` + founder-activation runbook shipped. All teams PASS.

---

## ADR-062: SPRINT-0026 — Founder G2 only (Platform idle)

**Date:** 2026-06-29  
**Status:** accepted  

Revenue €0 is configuration, not product. **Platform idle** until `check:founder-env` passes in production. SPRINT-0026 is founder-owned.

---

## ADR-063: G2 env activation deferred until Founder go-live

**Date:** 2026-06-25  
**Status:** accepted  
**Domain:** founder

### Context

SPRINT-0026 assumed immediate founder env setup (GA4, Brevo, Skyscanner). Founder directs: **do not set these variables now** — only when the site is ready and explicitly approved.

### Decision

1. G2 revenue env remains **unconfigured** until Founder says go.
2. `check:founder-env` is informational only; not a blocking gate for product work.
3. Activation runbook (`founder-activation.md`) applies at go-live, not before.

### Consequences

- SPRINT-0026 on hold (not cancelled).
- Platform may resume readiness sprints without live revenue keys.
- Paid traffic and newsletter `LIVE` still blocked until G2 at launch.

---

## ADR-064: SPRINT-0027 — Blog #5 (G2 deferred, product resumes)

**Date:** 2026-06-25  
**Status:** accepted  
**Domain:** founder

### Context

ADR-063 deferred G2 env activation. SPRINT-0026 (Founder G2) superseded on hold. Founder directed: **issue next sprint**.

### Decision

1. Close SPRINT-0026 as **superseded / on hold** — not cancelled; resumes at go-live.
2. Issue **SPRINT-0027** — Blog Post #5: Weekend Varsavia cost guide.
3. Month-2 content velocity resumes; G2 switches remain off.
4. Platform signal: `management/signals/platform/implement-current-sprint.md`.

### Rationale

Trust → Product Quality priority. Warsaw weekend diversifies blog funnel beyond Kraków (Growth alignment). No revenue env required.

---

## ADR-065: SPRINT-0027 — launch-cleared; SPRINT-0028 Danzica

**Date:** 2026-06-29  
**Status:** accepted  

All teams **PASS** on Warsaw weekend blog. **81 pages**, smoke **16/16**. Month-2 velocity continues with **SPRINT-0028** — Weekend Danzica (Baltic trust standard).

---

## ADR-066: SPRINT-0028 — launch-cleared; pause blog, SPRINT-0029 wave-2

**Date:** 2026-06-29  
**Status:** accepted  

Weekend cost trilogy complete (**82 pages**, smoke **17/17**). Creative density watch at 6 posts. **Pause blog #7.** Issue **SPRINT-0029** — enrich 12 wave-2 routes (Palermo remainder + Bologna/Venezia matrix) → 24/48 coverage.

---

## ADR-067: SPRINT-0029 — 50% route enrichment; SPRINT-0030 DEF-E008 hotfix

**Date:** 2026-06-29  
**Status:** accepted  

Wave-2 live: **24/48** routes enriched. Editorial **DEF-E008**: `napoli-wroclaw` PMO typo. Issue **SPRINT-0030** trust hotfix before wave-3 or Napoli promotion.

---

## ADR-068: SPRINT-0030 — DEF-E008 closed; SPRINT-0031 wave-3

**Date:** 2026-06-29  
**Status:** accepted  

Trust hotfix verified. Critical defects **0**. Issue **SPRINT-0031** — 12 northern-hub secondary routes → **36/48** (75%) enrichment.

---

## ADR-069: SPRINT-0031 — 75% enrichment; SPRINT-0032 final wave

**Date:** 2026-06-29  
**Status:** accepted  

**36/48** routes enriched. Issue **SPRINT-0032** — Bari + Catania (12 routes) → **48/48** G14 complete.

---

## ADR-070: G14 complete (48/48); SPRINT-0033 blog hub UX

**Date:** 2026-06-29  
**Status:** accepted  

Route editorial programme closed. **G14 ✅**. Pause blog #7 velocity; issue **SPRINT-0033** — `/blog` discovery UX for weekend cost cluster at 6 posts.

---

## ADR-071: SPRINT-0033 — G15 blog hub; SPRINT-0034 Warsaw visuals

**Date:** 2026-06-29  
**Status:** accepted  

Blog hub UX live (**G15 ✅**). Blog #7 paused. Issue **SPRINT-0034** — BL-052 Warsaw attraction image integrity.

---

## ADR-072: SPRINT-0034 — BL-052 closed; SPRINT-0035 Gdańsk visuals

**Date:** 2026-06-29  
**Status:** accepted  

Warsaw **8/8** unique attraction images (**G16 ✅**). Issue **SPRINT-0035** — Gdańsk harbour-reuse fix (weekend Danzica funnel).

---

## ADR-073: SPRINT-0035 — G17 Gdańsk visuals; SPRINT-0036 Wrocław

**Date:** 2026-06-29  
**Status:** accepted  

Gdańsk **8/8** unique attraction images (**G17 ✅**). Harbour reuse closed. Issue **SPRINT-0036** — Wrocław attraction integrity.

---

## ADR-074: SPRINT-0036 — G18 Wrocław; SPRINT-0037 Poznań (final guide)

**Date:** 2026-06-29  
**Status:** accepted  

Wrocław **8/8** unique images (**G18 ✅**). Issue **SPRINT-0037** — Poznań + Malta Lake (last major guide visual debt).

---

## ADR-075: Destination visual programme complete; SPRINT-0038 oscypek

**Date:** 2026-06-29  
**Status:** accepted  

Poznań **8/8** + Malta Lake (**G19 ✅**). Major guide visual arc closed. Issue **SPRINT-0038** — DEF-VIS-006 oscypek authenticity (last platform P0 visual).

---

## ADR-076: DEF-VIS-006 closed; resume blog — SPRINT-0039 Zakopane

**Date:** 2026-06-29  
**Status:** accepted  

Oscypek catalog upgraded (**G20 ✅**). Platform P0 visuals complete except founder portrait. Resume blog velocity: **SPRINT-0039** Weekend Zakopane (#7).

---

## ADR-077: SPRINT-0039 — blog #7 live; SPRINT-0040 hub intro

**Date:** 2026-06-29  
**Status:** accepted  

Zakopane weekend post live (**83 pages**, smoke **18/18**). Creative P1: hub intro missing Zakopane. Issue **SPRINT-0040** one-line fix. Hold post #8.

---

## ADR-078: SPRINT-0040 — hub intro fixed; SPRINT-0041 Vienna

**Date:** 2026-06-29  
**Status:** accepted  

Weekend hub intro aligned (**G15b ✅**). Blog #8 on hold. Issue **SPRINT-0041** — Vienna comparison (BL-124), fourth comparison spoke.

---

## ADR-079: SPRINT-0041 — comparison 4/4; SPRINT-0042 copy polish

**Date:** 2026-06-29  
**Status:** accepted  

Vienna comparison live (**84 pages**, smoke **19/19**). Comparison cluster complete. Issue **SPRINT-0042** P3 copy fixes (Vienna intro + pillar blog).

---

## ADR-080: Product build arc complete; SPRINT-0043 pre-launch gate

**Date:** 2026-06-29  
**Status:** accepted  

SPRINT-0001→0042 product arc **complete** at **84 pages**. No open platform P1. Issue **SPRINT-0043** formal go-live verification. Platform **standby** after until founder portrait + G2.

---

## ADR-081: SPRINT-0043 closed — G23 launch-ready; Platform standby

**Date:** 2026-06-29  
**Status:** accepted  

Pre-launch verification complete. All teams signed off. **G23 ✅.** Product arc SPRINT-0001→0043 **complete** at **84 pages**. Platform **standby** until founder portrait, G2 go-live, or explicit new sprint request.

---

## ADR-082: Founder continuous hardening — resume sprints until stop

**Date:** 2026-06-29  
**Status:** accepted  

Founder directive: bulletproof platform, zero errors. Resume sprinting; restore `work` loop. **SPRINT-0044** lint zero + build reliability. G2 still deferred. Sprints continue until founder says **stop**.

---

## ADR-083: Never-idle sprint pipeline

**Date:** 2026-06-29  
**Status:** accepted  

Founder rule: **no team may be without work.** Platform always has active sprint; queue depth ≥ 2 (`sprint-queue.md`). Team sign-off on N runs parallel to Platform building N+1. Review signals auto-filed on Platform report. **SPRINT-0045** issued while 0044 signs off.

---

## Pending decisions

| Topic | Decide by |
|-------|-----------|
| G2 go-live | Founder when ready |
| Founder portrait | Founder |
| Blog #8 | Post go-live or founder directive |
| Paid ads | Legal + G2 |
