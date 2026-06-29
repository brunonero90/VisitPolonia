# Logs

Chronological audit trail for orchestration activity — not application runtime logs.

## What to log

- Sprint started / completed
- Backlog grooming sessions
- Signal triage (promoted or dismissed)
- Feature flag flip decisions (with link to `decisions/`)
- Release or phase tags
- Agent handoff notes (“read sprint-003 before continuing”)

## Format

Prefer append-friendly daily files:

```
logs/
  2026-06-25.md
  2026-06-26.md
```

Entry template:

```markdown
## HH:MM — Event title

**Actor:** human | agent | ci
**Action:** brief description
**Refs:** sprint-001, ADR-003, backlog/P1-foo.md
```

## What not to log

- Application errors → use `src/lib/logger/` and future observability stack
- Verbose chat transcripts → summarize and link to decisions/reports instead

## Retention

Keep logs lightweight. Archive older months to `logs/archive/YYYY-MM/` if the folder grows large.
