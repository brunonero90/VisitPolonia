# Platform Report — SPRINT-0011 Trip Planner Lead Capture

**Date:** 2026-06-26 16:32  
**Sprint:** SPRINT-0011 (P1)  
**Scope:** Trip designer email gate — mirrors SPRINT-0010 budget pattern.

---

## Summary

Added «Invia l'itinerario via email» after trip planner results, wired to `/api/trip-email` with Brevo attributes. GA4 `trip_email_submit` event. P2: footer Guide link + newsletter anchor rename.

**Verification:** `npm run build` ✓ (72 pages) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Trip email API

**Route:** `POST /api/trip-email`

**Schema (`tripEmailSchema`):**
| Field | Type |
|-------|------|
| email | string |
| destination | slug (e.g. `krakow`) |
| days | 2–21 |
| summary | string (max 500) |
| title | string (max 200) |
| origin | optional ItalianCityId |

**Brevo attributes:**
- `SOURCE` = `trip-designer`
- `TRIP_DESTINATION`, `TRIP_DAYS`, `TRIP_SUMMARY`, `TRIP_TITLE`
- `TRIP_GUIDE_URL`, `TRIP_VOLI_URL` (when origin known)
- `TRIP_ORIGIN` (optional)

**Mock fallback:** same as budget email when Brevo env unset.

---

## UI

| File | Change |
|------|--------|
| `trip-email-capture.tsx` | Email form + success CTAs |
| `itinerary-result.tsx` | Renders capture after itinerary |
| `trip-form.tsx` | Passes `form` to result |
| `mock-itinerary.ts` | `primaryDestinationSlug` on output |
| `lib/trip-email.ts` | Origin parse + voli path helper |

**Copy:** «Ricevi un riepilogo del piano» — no exclusive offers; privacy link; demo badge when `!LIVE_NEWSLETTER`

**Success CTAs:** destination guide + `/voli/{origin}/{dest}` when origin parsed from prompt

---

## Analytics

- `trip_email_submit` in `lib/analytics` + GA4 provider

---

## P2 fixes

- `navigation.ts` footer «Guide» → `/destinations/krakow`
- Newsletter section `id="newsletter"` (was `offerte-voli`)
- `trust.ts` community newsletter href → `#newsletter`

---

## Runtime verification (`next start`)

| Check | Result |
|-------|--------|
| `/trip-designer` | **200** |
| `/strumenti/budget-viaggio-polonia` | **200** + budget CTA (regression) |
| `/flights` | **200** |
| `POST /api/trip-email` invalid | **400** |
| `POST /api/trip-email` valid | **200** |

---

## CGO #3 status

Dual lead capture live: **budget calculator** + **trip designer**.
