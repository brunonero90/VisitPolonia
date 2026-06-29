# Backlog

Prioritized work queue. Items here are **approved for eventual execution** but not yet scheduled.

## Priority prefixes

Use filenames or tags:

| Prefix | Meaning |
|--------|---------|
| `P0-` | Critical — blocks launch or breaks production |
| `P1-` | High — current roadmap target |
| `P2-` | Medium — valuable, not urgent |
| `P3-` | Low — nice to have |

Example: `P1-live-flights-amadeus-integration.md`

## Item template

```markdown
# Title

**Priority:** P0 | P1 | P2 | P3
**Domain:** platform | qa | creative | growth | editorial | founder
**Source signal:** optional link to signals/<domain>/file.md
**Estimate:** S | M | L | XL

## Problem

What we are solving.

## Acceptance criteria

- [ ] Measurable done conditions

## Notes

Dependencies, feature flags, risks.
```

## Grooming rules

1. Every item should trace to a signal, decision, or roadmap milestone.
2. Keep items **small enough for one sprint** — split if not.
3. Remove or archive items that are obsolete (note why in `logs/`).
4. Do not duplicate application tickets; this backlog is the product source of truth for VisitPolonia.

## States

Items move: `signals/` → `backlog/` → `sprints/` → `reports/` (+ optional removal from backlog).
