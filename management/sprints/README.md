# Sprints

Time-boxed execution containers. Each sprint groups backlog items with a clear goal and end date.

## Structure

Create one folder per sprint:

```
sprints/
  sprint-001-platform-foundation/
    README.md          ← goal, dates, owners
    items.md           ← backlog items included
    notes.md           ← optional daily notes
```

Or a single file for lightweight sprints:

```
sprints/
  2026-06-sprint-01.md
```

## Sprint README template

```markdown
# Sprint N — Title

**Start:** YYYY-MM-DD
**End:** YYYY-MM-DD
**Goal:** One sentence

## In scope

- [ ] Backlog item (link or filename)

## Out of scope

- Deferred items

## Exit criteria

- build passes
- reports filed in reports/<domain>/
```

## Lifecycle

1. Pull items from `backlog/` into the sprint folder.
2. Execute feature work in `src/` (outside management).
3. On completion, write domain reports and move unfinished items back to `backlog/`.
4. Log sprint start/end in `logs/`.

## Naming

Prefer `sprint-NNN-short-name` or `YYYY-MM-sprint-NN` for sortability.
