# Decisions

Architecture Decision Records (ADRs) and product choices with lasting impact.

## When to record

- Choosing an API vendor (Amadeus vs Skyscanner)
- Enabling a feature flag for production
- Cutting or deferring a roadmap item
- Adopting a pattern (e.g. repository swap for live data)
- Brand or positioning changes
- Process changes for agents or contributors

## Format

```markdown
# ADR-NNN: Title

**Date:** YYYY-MM-DD
**Status:** proposed | accepted | superseded | deprecated
**Domain:** platform | qa | creative | growth | editorial | founder

## Context

What forced the decision.

## Options considered

1. Option A — pros/cons
2. Option B — pros/cons

## Decision

What we chose.

## Consequences

Positive and negative outcomes; follow-up work.
```

## Numbering

Use sequential `ADR-001`, `ADR-002`, … in the filename: `ADR-001-mock-first-api-swap-later.md`.

## Superseding

When a decision changes, create a new ADR and mark the old one `superseded` with a link to the replacement.

## Audience

Future agents and team members who need to know **why** the codebase looks the way it does.
