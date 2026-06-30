# G2 Env Activation — Deferred

**Date:** 2026-06-25  
**Domain:** founder  
**Severity:** medium  
**Source:** founder

## Observation

Founder will **not** set revenue/env variables (GA4, Brevo, Skyscanner, etc.) until the site is ready and explicitly approved.

## Impact

- `check:founder-env` expected to fail locally until go-live.
- No pressure to configure hosting secrets during product-readiness phase.
- Newsletter live mode and paid distribution remain off.

## Suggested action

Resume product-readiness sprints. Revisit `founder-activation.md` only when Founder signals go-live.
