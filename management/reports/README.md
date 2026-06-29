# Reports

Outcomes and retrospectives after work is done. Reports close the loop opened by `signals/` and `backlog/`.

## What belongs here

- Sprint summaries (shipped, deferred, blocked)
- QA sign-off notes per release or phase
- Post-mortems on incidents or regressions
- Metric snapshots after a growth experiment
- Content publish logs (new destinations, guide updates)

## What does not belong here

- Raw observations → `signals/`
- Future work → `backlog/`
- Unresolved debates → `decisions/` (until decided)

## Subfolders

Mirror the six domains under `reports/<domain>/`.

## Format

```markdown
# Report title

**Date:** YYYY-MM-DD
**Domain:** platform | qa | creative | growth | editorial | founder
**Sprint / phase:** optional reference

## Summary

One paragraph outcome.

## Shipped

- Item 1
- Item 2

## Verified

- build / test / manual checks

## Open follow-ups

- Link to new signals or backlog items
```

## Cadence

Write a report when a sprint ends, a phase ships, or a significant signal is resolved.
