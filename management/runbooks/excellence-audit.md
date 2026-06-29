# Excellence Audit Runbook (SPRINT-0016)

**Purpose:** Automated trust verification before deploy — catch broken links, route failures, and affiliate mapping bugs (e.g. Palermo → Palma de Mallorca).

**Pre-deploy gate (proposed):**

```bash
npm run build && npm run check:trust
```

---

## Scripts

| Command | What it checks |
|---------|----------------|
| `npm run check:links` | Crawls all indexable pages (sitemap paths); verifies every internal `href="/…"` returns HTTP 200 |
| `npm run check:routes` | All 48 `/voli/{origin}/{destination}` pages → 200 + correct Italian city names in HTML |
| `npm run check:affiliates` | Skyscanner slug mappings + HTML spot-check on palermo/milano/napoli routes |
| `npm run smoke` | 10 money URLs (ADR-020) |
| `npm run check:trust` | Runs all four in sequence |

---

## When to run

| Event | Command |
|-------|---------|
| Before any deploy | `npm run build && npm run check:trust` |
| After route/affiliate changes | `check:routes` + `check:affiliates` |
| After navigation/content changes | `check:links` |
| After funnel sprint | Full `check:trust` |

---

## Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `TRUST_PORT` / `SMOKE_PORT` | `3010` | Port for spawned `next start` |
| `TRUST_BASE_URL` / `SMOKE_BASE_URL` | — | Skip spawn; use existing server |

Example against running server:

```bash
npm run build
TRUST_BASE_URL=http://127.0.0.1:3000 npm run check:trust
```

---

## Interpreting failures

### Link check

| Output | Action |
|--------|--------|
| `href` + `foundOn` | Fix broken link on source page or create missing route |
| Indexable page itself 404 | Critical — page not built or wrong path |

### Route validator

| Output | Action |
|--------|--------|
| HTTP ≠ 200 | Check `generateStaticParams`, launch-routes manifest |
| Missing city name | Slug/display name mismatch in `flight-routes.ts` |
| Forbidden label (e.g. Palma) | Affiliate or copy bug — check `skyscanner.ts` |

### Affiliate validator

| Output | Action |
|--------|--------|
| `Forbidden Skyscanner origin slug "palm" for palermo` | **Critical** — Palermo mapped to Palma de Mallorca |
| HTML affiliate ≠ expected slug | Rebuild; verify `buildSkyscannerDeepLink` |

### Known ambiguous mappings

| City slug | Must NOT map to | Correct Skyscanner slug |
|-----------|-----------------|-------------------------|
| `palermo` | `palm` (Palma PMI) | `pale` (Palermo PMO) |

---

## Image integrity (P2 — manual)

Automated image↔content matching is not yet scripted. Creative team audits via Visual Integrity Report. Future approach: manifest in `src/content/images.ts` with expected city keys per page type.

---

## Defect severity

| Severity | Platform action this sprint |
|----------|----------------------------|
| **Critical** | Fix immediately; re-run `check:trust` |
| **Major** | Backlog with severity tag |
| **Minor** | Backlog |

---

## Team reports

| Team | Deliverable |
|------|-------------|
| QA | `management/reports/qa/qa-defect-report-YYYY-MM-DD.md` |
| Growth | `management/reports/growth/revenue-integrity-report-YYYY-MM-DD.md` |
| Creative | `management/reports/creative/visual-integrity-report-YYYY-MM-DD.md` |
| Editorial | `management/reports/editorial/editorial-integrity-report-YYYY-MM-DD.md` |

Platform automation unblocks QA/Growth route and affiliate checks.

---

*Trust before scale — no new features until Critical = 0.*
