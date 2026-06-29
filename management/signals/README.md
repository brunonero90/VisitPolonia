# Signals

Incoming observations that may become work. Signals are **inputs**, not commitments.

## What belongs here

- Bug reports and regression notices
- User feedback summaries
- Metric anomalies (traffic, conversion, errors)
- Competitive or market observations
- Ideas and spikes worth evaluating
- Blockers discovered during development

## What does not belong here

- Approved work items → `backlog/`
- Completed outcomes → `reports/`
- Final decisions → `decisions/`

## Subfolders

Each domain has its own inbox:

- `platform/` — technical debt, API readiness, performance
- `qa/` — test gaps, flaky tests, visual regressions
- `creative/` — design feedback, asset issues, UX friction
- `growth/` — SEO gaps, funnel drops, analytics events
- `editorial/` — content accuracy, missing guides, translation needs
- `founder/` — strategic pivots, priority shifts, scope questions

## Format

Create one markdown file per signal:

```markdown
# Title

**Date:** YYYY-MM-DD
**Domain:** platform | qa | creative | growth | editorial | founder
**Severity:** low | medium | high | critical
**Source:** user | analytics | team | agent

## Observation

What was noticed.

## Impact

Who or what is affected.

## Suggested action

Optional next step (triage into backlog or dismiss).
```

## Triage

Review signals regularly. Promote actionable items to `backlog/` and reference the signal filename.
