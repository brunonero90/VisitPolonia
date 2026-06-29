# Sprint 0025 — Founder Activation Toolkit

**Sprint Number:** 0025  
**Status:** ACTIVE  
**Start:** 2026-06-29  
**End:** 2026-07-06 (1 week)

---

## Sprint Title

**Revenue Readiness — Founder Env & Monitoring**

---

## Business Goal

Unblock **G2 Revenue** by giving the founder a clear activation path and automated env verification — no new product pages.

Product is built (80 URLs, trust gates, SEO schema). **Revenue = €0 because env is not live.**

---

## Why this sprint matters

Every sprint since 0016 proved the product works. Growth, QA, and Editorial are blocked on founder-only items: Brevo, GA4, Skyscanner, UptimeRobot, legal. This sprint equips the founder to flip those switches with confidence.

---

## Platform Team tasks

### P0 — Env checker

1. `scripts/check-founder-env.mjs` — verify presence of:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - `BREVO_API_KEY`, `BREVO_LIST_ID`
   - `SKYSCANNER_AFFILIATE_ID`
   - `NEXT_PUBLIC_LIVE_NEWSLETTER` (warn if true without Brevo)
2. `npm run check:founder-env` in `package.json`
3. Exit 0 if all present; exit 1 with clear missing-var list

### P0 — Runbook

4. `management/runbooks/founder-activation.md` — step-by-step:
   - GA4 setup + verify events
   - Brevo list + welcome automations (budget + trip segments)
   - Skyscanner affiliate ID + Palermo click test
   - UptimeRobot 5 URLs (from runtime-smoke runbook)
   - Legal sign-off before paid ads
   - Pre-deploy: `npm run build && npm run check:trust`

### P1 — Optional

5. Link runbooks from `management/dashboard/status.md` reference section

---

## Out of scope

- New pages, blog posts, comparisons
- Wave-2 editorial
- Portrait upload (founder asset)
- Actually setting production secrets (founder only)

---

## Acceptance criteria

- [ ] `check:founder-env` runs and reports missing vars
- [ ] Founder activation runbook complete
- [ ] QA verifies script does not leak secrets to logs

---

## Definition of done

Founder has a single checklist + one command to see what's missing before going live.

---

*Founder test:*  
Can you see exactly which switch is still off? — Target: yes.
