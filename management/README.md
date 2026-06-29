# VisitPolonia — Management Orchestration

File-based coordination layer for planning, execution, and review. No application code lives here — only signals, reports, decisions, and logs that humans and agents read before doing feature work.

## How it works

```
signals/     →  Incoming observations (bugs, ideas, metrics, blockers)
     ↓
backlog/     →  Prioritized work items derived from signals
     ↓
sprints/     →  Time-boxed batches of backlog items
     ↓
[feature work in src/ — outside this folder]
     ↓
reports/     →  Outcomes, QA results, retrospectives per domain
     ↓
decisions/   →  Recorded choices (architecture, product, process)
     ↓
roadmap/     →  Long-horizon direction and milestones
     ↓
logs/        →  Chronological audit trail of orchestration activity
```

## Domains

Six parallel tracks share the same folder shape under `signals/` and `reports/`:

| Domain | Focus |
|--------|--------|
| **platform** | Architecture, APIs, services, infrastructure, performance |
| **qa** | Testing, regressions, build health, acceptance criteria |
| **creative** | Visual design, UX, brand, imagery, motion |
| **growth** | SEO, analytics, conversion, newsletter, partnerships |
| **editorial** | Content, guides, copy, localization, CMS readiness |
| **founder** | Strategy, priorities, scope, go/no-go, vision |

## Conventions

### File naming

Use ISO dates and short slugs:

```
YYYY-MM-DD-short-description.md
```

Examples: `2026-06-25-live-flights-spike.md`, `2026-Q3-roadmap.md`

### Signal → backlog flow

1. Drop a signal in the relevant `signals/<domain>/` folder.
2. Triage into `backlog/` with priority (`P0`–`P3`) in the filename or front matter.
3. Pull items into `sprints/<sprint-id>/` when scheduled.

### Reports

After work completes, write a report to `reports/<domain>/` summarizing what shipped, what was verified, and open follow-ups.

### Decisions

When a choice affects future work (tech stack, feature cut, API vendor), record it in `decisions/` with context, options considered, and outcome.

### Logs

Append lightweight entries to `logs/` for orchestration events (sprint start/end, backlog grooming, flag flips).

## Rules for agents and contributors

1. **Read before building** — Check `backlog/`, `sprints/`, `decisions/`, and recent `signals/` before starting feature work.
2. **Do not edit application code from this folder** — Management is documentation and coordination only.
3. **One source of truth** — If a decision is made in chat, persist it in `decisions/`.
4. **Close the loop** — Every shipped item should have a corresponding report or log entry.

## Related documentation

- Application architecture: [`ARCHITECTURE.md`](../ARCHITECTURE.md) (project root)
- Product codebase: [`src/`](../src/)
