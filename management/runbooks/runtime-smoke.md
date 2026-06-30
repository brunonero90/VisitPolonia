# Runtime Smoke Runbook (ADR-020)

**Purpose:** Catch production-only failures (e.g. `/flights` HTTP 500 from server/client boundary bugs) that `npm run build` does not detect.

**Script:** `npm run smoke` → `scripts/smoke.mjs`

---

## When to run

| Event | Command |
|-------|---------|
| Before merging flight/route/tool changes | `npm run build && npm run smoke` |
| After any sprint touching `/flights`, `/voli/*`, capture, or comparisons | Same |
| Pre-deploy (founder) | Same on release candidate build |
| Post-deploy sanity | `SMOKE_BASE_URL=https://visitpolonia.it npm run smoke` |

---

## Local steps

1. `npm run build`
2. `npm run smoke` (spawns `next start` on port **3010** by default)
3. All 19 URLs must return **200** — script exits `1` on any failure

### Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `SMOKE_PORT` | `3010` | Port for spawned `next start` |
| `SMOKE_BASE_URL` | `http://127.0.0.1:{PORT}` | If set, skip spawn and hit existing server |

Example against running dev/prod server:

```bash
SMOKE_BASE_URL=http://localhost:3000 npm run smoke
```

---

## Monitored URLs (money funnel)

| URL | Why |
|-----|-----|
| `/flights` | Flight hub |
| `/flights?from=milano` | Homepage search funnel |
| `/voli/milano/krakow` | Route money page sample |
| `/strumenti/budget-viaggio-polonia` | Budget calculator + email |
| `/trip-designer` | Trip planner + email |
| `/confronta` | Comparison hub index |
| `/confronta/polonia-vs-croazia` | Comparison SEO |
| `/confronta/polonia-vs-praga` | Comparison SEO |
| `/confronta/polonia-vs-budapest` | Comparison SEO |
| `/confronta/polonia-vs-vienna` | Comparison SEO |
| `/chi-siamo` | Trust / founder page |
| `/blog` | Blog index |
| `/blog/polonia-croazia-praga-budapest-2026` | Blog pillar |
| `/blog/weekend-krakow-2026` | Blog post #2 |
| `/blog/voli-palermo-polonia-2026` | Blog post #3 |
| `/blog/natale-polonia-2026` | Blog post #4 |
| `/blog/weekend-varsavia-2026` | Blog post #5 |
| `/blog/weekend-danzica-2026` | Blog post #6 |
| `/blog/weekend-zakopane-2026` | Blog post #7 |

---

## UptimeRobot checklist (founder — BL-083)

Create HTTP(s) monitors for production:

1. `https://visitpolonia.it/flights`
2. `https://visitpolonia.it/flights?from=milano`
3. `https://visitpolonia.it/voli/milano/krakow`
4. `https://visitpolonia.it/strumenti/budget-viaggio-polonia`
5. `https://visitpolonia.it/trip-designer`

Alert on non-200. Interval: 5 minutes recommended for `/flights`; 15 minutes for others.

---

## Pre-deploy checklist

- [ ] `npm run build` passes
- [ ] `npm run test` passes
- [ ] `npm run smoke` passes (all 19 URLs → 200)
- [ ] Brevo/GA4 env documented if capture sprint shipped
- [ ] Platform report includes smoke output table

---

## Failure response

1. Read smoke output — which URL failed and status code
2. Reproduce: `npm run start` + manual browser check
3. For `/flights` failures: check server/client imports (ADR-020 pattern)
4. Fix, rebuild, re-run smoke before merge

---

*ADR-020: Build green is necessary but not sufficient for funnel pages.*
