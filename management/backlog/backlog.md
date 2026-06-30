# VisitPolonia Backlog

**Last groomed:** 2026-06-29 (SPRINT-0045 closed)  
**Active sprint (Platform):** Awaiting team sign-off on SPRINT-0045  
**Sign-off pending:** SPRINT-0044

---

## Completed

| ID | Item | Sprint | Closed |
|----|------|--------|--------|
| BL-150 | Route-level `error.tsx` on money pages | 0045 | 2026-06-29 |
| BL-149 | API route error handling + validation hardening | 0045 | 2026-06-29 |
| BL-148 | `check:lint` deploy gate + lint zero | 0044 | 2026-06-29 |
| DEF-BLD-001 | Prebuild `.next` clean | 0044 | 2026-06-29 |
| DEF-LINT-001–006 | ESLint errors + warnings | 0044 | 2026-06-29 |
| BL-146 | Pre-launch gate verification | 0043 | 2026-06-29 |
| BL-147 | Founder launch-ready handoff doc | 0043 | 2026-06-29 |
| BL-145 | Pillar blog 4 comparisons | 0042 | 2026-06-29 |
| BL-124 | Vienna comparison | 0041 | 2026-06-29 |
| BL-143 | Blog hub intro Zakopane | 0040 | 2026-06-29 |
| BL-142 | Blog #7 Weekend Zakopane | 0039 | 2026-06-29 |
| DEF-VIS-006 | Oscypek imagery | 0038 | 2026-06-29 |
| BL-141 | Poznań + Malta Lake images | 0037 | 2026-06-29 |
| BL-140 | Wrocław attraction unique images | 0036 | 2026-06-29 |
| BL-139 | Gdańsk attraction unique images | 0035 | 2026-06-29 |
| BL-052 | Warsaw attraction unique images | 0034 | 2026-06-29 |
| BL-137–BL-138 | Blog hub weekend cluster | 0033 | 2026-06-29 |
| BL-134–BL-135 | Wave-4 Bari + Catania (48/48) | 0032 | 2026-06-29 |
| BL-131 | Wave-3 route editorial (36/48) | 0031 | 2026-06-29 |
| DEF-E008 | Napoli-Wrocław PMO fix | 0030 | 2026-06-29 |
| BL-123–BL-129 | Wave-2 route editorial (24/48) | 0029 | 2026-06-29 |
| BL-119–BL-121 | Blog #5 Weekend Varsavia | 0027 | 2026-06-29 |
| BL-001–BL-117 | Prior arc | 0001–0025 | 2026-06-29 |

---

## P0 — Queued

| ID | Item | Sprint |
|----|------|--------|
| BL-151 | Expanded smoke — all 84 indexable URLs | 0046 |
| BL-152 | API route Vitest coverage | 0047 |

---

| ID | Item | Owner |
|----|------|-------|
| DEF-VIS-001 | Founder portrait `/chi-siamo` | Founder + Creative |
| BL-023 | GA4 | Founder |
| BL-091 | Brevo | Founder |
| BL-023b | Skyscanner affiliate | Founder |
| BL-024 | Legal review for paid traffic | Founder |
| BL-083b | UptimeRobot monitors | Founder |

---

## P1 — Queued (on hold until founder go-live)

| ID | Item |
|----|------|
| BL-128 | Blog #8 |
| BL-127 | Blog hero photography |
| BL-125 | Comparison #5 |

---

## Deploy gates

```bash
npm run build && npm test && npm run check:lint && npm run check:trust
```

G2 gate (founder): `npm run check:founder-env` → exit 0 in production
