# Editorial Report — SPRINT-0001 Content–Image Alignment

**Date:** 2026-06-25 16:06  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0001 — Visual Authenticity & Image Integrity  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-25-1601.md`

---

## Executive summary

**Verdict: APPROVED with follow-ups**

SPRINT-0001 resolves the most damaging editorial–visual failures on the site: food images that showed the wrong dish, duplicate harbour/pier assets, and mislabeled nature shots. Italian copy in `food.ts`, `experiences.ts`, `gallery.ts`, and `destination-guides.ts` now aligns with catalog keys at the dish/landmark level.

The sprint materially improves **trustworthiness** — a reader who orders żurek after seeing the homepage food section will no longer encounter a pile of pastries. That alone justifies release.

Remaining gaps are **geographic precision** (Varsavia and Poznań attraction grids), **alt-text centralization** (metadata exists but components still hardcode), and **copy hygiene** unrelated to images but visible adjacent to corrected assets.

---

## Verification — Food (`src/content/food.ts`)

| Dish (IT) | Key | Editorial alignment | Notes |
|-----------|-----|---------------------|-------|
| Pierogi | `pierogi` | ✓ Pass | Alt in `IMAGE_METADATA` matches gallery item 8 — preparation framing is correct for “ravioli polacchi fatti a mano” copy. |
| Żurek | `zurek` | ✓ Pass | Soup bowl replaces pastry mislabel. Copy still says “comfort food” — Anglicism; out of sprint scope. |
| Bigos | `bigos` | ✓ Pass | Stew pan replaces cooked-pierogi plate. Description “stufato di crauti” now credible. |
| Oscypek | `oscypek` | ✓ Pass | Mountain cheese asset; aligns with Zakopane attraction `oscypek` key. |
| Pączki | `paczki` | ✓ Pass | Polish pastry asset. Copy “a Carnevale” remains culturally imprecise (Polish *Tłusty Czwartek*) — flag for future copy pass. |

**Homepage food section** (`food.tsx`) uses `alt={item.name}` — minimal but accurate post-sprint. Could be enriched from `getImageAlt()` in a later sprint.

---

## Verification — Experiences (`src/content/experiences.ts`)

| Experience | Key | Editorial alignment | Notes |
|------------|-----|---------------------|-------|
| Cucina Tradizionale | `pierogiCooked` | ✓ Pass | Served-dish image matches “tradizione culinaria” framing; distinct from raw `pierogi` in food section and discovery story. |
| Musei | `warsawOldTown` | ✓ Acceptable | POLIN/Auschwitz copy is heavy; Old Town reconstruction is a reasonable visual shorthand, not literal. |
| Other 6 | Various | ✓ Pass | No regressions spotted. |

---

## Verification — Destinations (`src/content/destination-guides.ts`)

| City | Hero key | Status | Editorial notes |
|------|----------|--------|-----------------|
| Kraków | `krakowRynek` | ✓ Pass | Attractions varied; Wieliczka uses `malborkCastle` — geographically wrong castle but editorially acceptable as “fortress/day trip” placeholder until dedicated Wieliczka asset. |
| Varsavia | `warsawSkyline` | ⚠ Partial | 6+ attractions reuse `warsawSkyline`, `warsawOldTown`, `warsawLazienki`. Copy is distinct; imagery will feel repetitive to readers scrolling the guide. |
| Gdańsk | `gdanskWaterfront` | ✓ Pass | `sopotPier` fix is high-value — Sopot copy now has a pier, not a duplicate harbour. |
| Wrocław | `wroclawMarket` / `wroclawCathedral` | ⚠ Partial | Rynek/Cathedral alternation is acceptable but thin for 8 attractions. |
| Poznań | `poznanMarket` | ⚠ Partial | **Cytadela → `warsawLazienki`** is geographically misleading; park photo ≠ Poznań fortress. Malta Lake → `masuriaAerial` is a stretch but less harmful. |
| Zakopane | `zakopaneWooden` | ✓ Pass | Intentional split with `zakopaneGiewont` on list card — hero emphasizes architecture, card emphasizes peaks. Editorially coherent. `oscypek` on market attraction is excellent. |

---

## Verification — Gallery (`src/content/gallery.ts`)

All 16 items use Italian alt strings. Item 8 alt (“Pierogi crudi fatti a mano…”) now matches `IMAGE_METADATA.pierogi` — good cross-file consistency. Item 16 oscypek alt enriched vs generic name-only pattern elsewhere.

---

## Alt text & metadata (`src/content/images.ts`)

**Added:** `IMAGE_METADATA` + `getImageAlt()` for food and key landmarks.

**Gap:** Components still bypass central metadata in most places:

| Component | Current alt pattern | Recommendation |
|-----------|---------------------|----------------|
| `food.tsx` | `item.name` | Wire `getImageAlt()` via key lookup |
| `experiences.tsx` | `exp.title` | Same |
| `route-card.tsx` / drawer | `route.destinationName` | Acceptable for flights; optional city alt from `CITY_IMAGES` |
| `city-food-section.tsx` | Generic “Cucina tipica a {city}” | Should use `foodImageKey` + metadata |

Not blocking for SPRINT-0001; schedule as SPRINT-0002 editorial/QA item.

---

## Copy issues visible next to corrected images

These were **not** in sprint scope but affect perceived quality on the same screens:

1. **Żurek** — “comfort food autentico” (`food.ts`) — replace with Italian equivalent.
2. **Pączki** — “specialmente a Carnevale” — should reference *giovedì grasso* or Polish tradition.
3. **Wrocław attraction** — “lampi a gas” should be **lampade a gas** (language error, not image).
4. **Experiences — Laghi** — “natura incontaminata” remains generic marketing copy under a now-correct Masuria aerial.

---

## Signal follow-ups — disposition

| # | Item | Priority | Owner | Action |
|---|------|----------|-------|--------|
| 1 | Warsaw guide image repetition | P2 | Creative / Platform | Source 3–4 Warsaw-specific assets (POLIN exterior, Praga street, PKiN terrace, river bridge) |
| 2 | Poznań Cytadela → `warsawLazienki` | P1 | Creative | Replace with Poznań park/fortress asset before next marketing push |
| 3 | Wire `getImageAlt()` into components | P2 | Platform | Reduces drift between `gallery.ts` and section components |
| 4 | Wieliczka attraction image | P3 | Creative | Optional dedicated salt-mine asset |
| 5 | Copy pass on food.ts Anglicisms | P2 | Editorial | Separate copy sprint |

---

## SEO & accessibility impact

- **Positive:** Food and landmark alts are now descriptive in Italian — better image search and screen-reader experience for corrected keys.
- **Unchanged:** Many destination attraction alts remain attraction name only (`top-attractions.tsx`) — sufficient but not premium.
- **Structured data:** No change required this sprint.

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Food dish ↔ image accuracy | ✓ Approved |
| Experience traditional-food framing | ✓ Approved |
| Gdańsk/Sopot pier integrity | ✓ Approved |
| Destination hero keys | ✓ Approved |
| Gallery alt language | ✓ Approved |
| Geographic precision (all attractions) | ⚠ Deferred — see follow-ups |
| Alt centralization in UI | ⚠ Deferred |

**Editorial recommendation:** Merge sprint. File Poznań Cytadela image replacement as **P1** in next creative backlog item.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
