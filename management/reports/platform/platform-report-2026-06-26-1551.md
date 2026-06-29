# Platform Report — SPRINT-0010 Lead Capture & Email Honesty

**Date:** 2026-06-26 15:51  
**Sprint:** SPRINT-0010 (P1)  
**Scope:** Budget calculator email gate, newsletter honesty sweep, navbar Chi siamo fix.

---

## Summary

Added email capture on budget calculator results wired to Brevo via `/api/budget-email`. Harmonized newsletter and community copy. Navbar «Chi siamo» now points to `/chi-siamo`.

**Verification:** `npm run build` ✓ (71 pages) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Calculator email gate

| File | Change |
|------|--------|
| `src/app/api/budget-email/route.ts` | POST endpoint — Brevo attributes + mock fallback |
| `src/lib/validation/schemas.ts` | `budgetEmailSchema` |
| `src/components/tools/budget-calculator.tsx` | «Invia la stima» form after result |
| `brevo-newsletter.service.ts` | Optional `attributes` on subscribe |
| `lib/analytics` | `budget_email_submit` GA4 event |

**Payload:** origin, destination, days, style, min/max, `BUDGET_VOLI_URL`

**Copy:** «Ricevi un riepilogo della stima» — no weekly offers promise; privacy link visible; demo badge when `!LIVE_NEWSLETTER`

**Brevo env:** `BREVO_API_KEY` + `BREVO_LIST_ID` (+ `NEXT_PUBLIC_LIVE_NEWSLETTER=true` for live UX). Without env: mock service accepts request with honest demo success message.

---

## Newsletter honesty sweep

| File | Before | After |
|------|--------|-------|
| `newsletter.tsx` | «ogni settimana le migliori offerte» | «Aggiornamenti su rotte e destinazioni» |
| `community-section.tsx` | «Ogni settimana condividiamo offerte» | «seguiteci quando pubblichiamo» |

**Grep `ogni settimana`:** 1 match remaining in `trust.ts` — founder lifestyle copy («viaggia qui ogni settimana»), not an email cadence promise.

---

## Navbar fix

| File | Change |
|------|--------|
| `navbar.tsx` | `#chi-siamo` → `/chi-siamo` |
| `config/navigation.ts` | mainNavigation + footerNavigation azienda |

---

## Runtime verification (`next start`)

| URL | Status | Check |
|-----|--------|-------|
| `/strumenti/budget-viaggio-polonia` | **200** | «Invia la stima» in HTML |
| `/` | **200** | no weekly offer headline in newsletter/community |
| `/flights` | **200** | regression |
| `/chi-siamo` | reachable via `/chi-siamo` link in SSR |

---

## Constraints honored

- Reused Brevo path — no new email provider
- No new pages beyond API route
- Honest demo mode when env unset
