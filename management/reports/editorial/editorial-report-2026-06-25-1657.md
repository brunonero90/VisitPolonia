# Editorial Report — SPRINT-0003 Destination Visual Integrity

**Date:** 2026-06-25 16:57  
**Signal:** `management/signals/editorial/review.md`  
**Sprint:** SPRINT-0003 — Destination Visual Integrity  
**Reviewer:** Editorial Director  
**Reference:** `management/reports/platform/platform-report-2026-06-25-1646.md`  
**Prior editorial:** `editorial-report-2026-06-25-1606.md` (SPRINT-0001 follow-ups)

---

## Executive summary

**Verdict: APPROVED — closes SPRINT-0001 P1 blocker**

SPRINT-0003 resolves the most credibility-damaging geographic errors flagged since the first editorial review: Poznań Cytadela no longer shows Warsaw Łazienki, Wieliczka no longer shows Malbork, and city food heroes now reflect regional cuisine instead of generic Polish defaults.

`getImageAlt()` is wired across destination food, homepage food, experiences, and attractions — a meaningful editorial infrastructure win that reduces future drift.

**One new copy–image tension introduced:** Varsavia food hero is `zurek`, but żurek does not appear in the city's `food[]` list. Platform team documented this; editorial recommends a copy fix in SPRINT-0004.

---

## Verification — SPRINT-0001 follow-ups

| Issue | Prior priority | Status | Editorial verdict |
|-------|----------------|--------|-------------------|
| Poznań Cytadela → `warsawLazienki` | **P1** | ✓ `poznanCytadela` | **Resolved** — alt text names park and city |
| Wieliczka → `malborkCastle` | P3 | ✓ `wieliczkaSaltMine` | **Resolved** — major trust fix for Kraków guide |
| Warsaw attraction diversity | P2 | Deferred | Unchanged — still 3 keys across 8 attractions |
| Malta Lake → `masuriaAerial` | — | Deferred | Unchanged — acceptable stretch, not ideal |
| Wire `getImageAlt()` | P2 | ✓ Done | **Resolved** |

---

## Verification — Food hero ↔ dish list alignment

| City | `foodImageKey` | Primary dishes in `food[]` | Aligned? |
|------|----------------|------------------------------|----------|
| Kraków | `pierogi` | Pierogi, Żurek, Zapiekanka, Obwarzanek | ✓ Yes |
| Varsavia | `zurek` | Zupa pomidorowa, Kotlet schabowy, Flaki, Pączki | **✗ No** — hero shows żurek; list omits it. Either add Żurek to list or hero → kotlet/schabowy key when available |
| Gdańsk | `gdanskSeafood` | Zupa rybna, Śledź, Pierogi al salmone, Goldwasser | ✓ Yes — Baltic focus matches copy |
| Wrocław | `pierogiCooked` | Śląski pieróg, Rolada, Kluski, Piwo craft | ✓ Yes — pieróg is lead dish |
| Poznań | `poznanRogal` | Rogal świętomarciński, Pyry, Ślepy Marcin, Birra | ✓ Yes — signature pastry hero |
| Zakopane | `oscypek` | Oscypek, Kwaśnica, Halušky, Kiełbasa | ✓ Yes |

**Varsavia** is the only city where a reader scrolling «Cosa mangiare» sees a large żurek image beside a list that never mentions żurek. This undermines the sprint's own copy-alignment goal.

---

## Verification — Attraction imagery

### Kraków
- Wieliczka → `wieliczkaSaltMine` with alt «sala sotterranea con lampadario» — **excellent** editorial fix.

### Gdańsk
- `gdanskWaterfront` reduced to 2 uses; harbour/museum cluster uses `gdanskHarbour` — **improved**.
- **Oliwa** (baroque cathedral) still uses `gdanskHarbour` — port architecture, not cathedral. Acceptable placeholder; note for creative backlog.

### Wrocław
- Hala Stulecia → `wroclawCentennialHall` — **strong** — UNESCO dome matches copy.
- Rynek usage down to 2 — **improved**.

### Poznań
- Cytadela → `poznanCytadela` — **P1 resolved**.
- Ostrów Tumski → `poznanCathedral` — appropriate.
- Imperial Castle → `poznanCathedral` — castle ≠ cathedral; weak but better than market square repeat.
- Śródka mural quarter → `poznanCytadela` — park image for mural district is imprecise; low priority.

### Varsavia
- No changes — POLIN, Praga, Insurrezione still share Old Town / skyline keys. Deferred per BL-052.

---

## Alt text — language & accessibility

| Surface | Before | After | Verdict |
|---------|--------|-------|---------|
| `city-food-section.tsx` | «Cucina tipica a {city}» | `getImageAlt(foodImageKey)` | ✓ Pass — descriptive Italian |
| `food.tsx` (homepage) | `item.name` only | `getImageAlt(item.imageKey)` | ✓ Pass |
| `experiences.tsx` | `exp.title` | `getImageAlt(exp.imageKey)` | ✓ Pass |
| `top-attractions.tsx` | `attraction.name` | `getImageAlt(key, attraction.name)` | ✓ Pass — fallback sensible |

**New metadata quality (sample):**
- `poznanRogal` — «Rogal świętomarciński — dolce tipico di Poznań» ✓
- `gdanskSeafood` — «Pesce affumicato del Baltico» ✓
- `wieliczkaSaltMine` — accurate, evocative ✓

**Metadata subject line** for `poznanRogal` uses English «croissant» internally — not user-facing; Italian alt is correct.

---

## Copy issues unchanged (out of sprint scope)

These remain visible on destination pages reviewed alongside image fixes:

| Location | Issue |
|----------|-------|
| Wrocław attractions | «**lampi** a gas» — should be **lampade** a gas |
| Multiple guides | «comfort food» Anglicism |
| Poznań `destinations.ts` card | «billy goats» if not fixed elsewhere |
| Gdańsk food list | «Pierogi z łososiem» — Polish diacritics in Italian body copy OK for dish names |

---

## Deferred items — editorial disposition

| Item | Priority | Recommendation |
|------|----------|----------------|
| Warsaw attraction image diversity (POLIN, Praga, PKiN) | P2 | Next creative sprint — BL-052 |
| Malta Lake local asset | P3 | Low urgency |
| Warsaw żurek hero vs food list | **P1** | Add Żurek to Varsavia `food[]` **or** change hero; 5-minute editorial fix |
| Oliwa cathedral asset | P3 | Creative |
| Imperial Castle Poznań dedicated key | P3 | Creative |

---

## Cross-sprint editorial scorecard

| Sprint | Focus | Editorial outcome |
|--------|-------|-------------------|
| SPRINT-0001 | Food/catalog accuracy | Approved with follow-ups |
| SPRINT-0002 | Trust & honesty | Approved with residual gaps |
| SPRINT-0003 | Destination visual integrity | **Approved — P1 Cytadela/Wieliczka closed** |

Destination guides are now **editorially defensible** for external promotion of Kraków, Gdańsk, Wrocław, and Poznań. Varsavia guide remains strong on copy but weak on image diversity and food hero alignment.

---

## Sign-off

| Criterion | Status |
|-----------|--------|
| Poznań Cytadela geographic fix | ✓ Approved |
| Wieliczka geographic fix | ✓ Approved |
| City food heroes (5/6 aligned) | ⚠ Varsavia exception |
| `getImageAlt()` wiring | ✓ Approved |
| Attraction reuse reduced (Gdańsk, Wrocław, Poznań) | ✓ Approved |
| Warsaw attraction diversity | — Deferred |
| Zero copy–image tension | ✗ Varsavia żurek |

**Editorial recommendation:** Merge SPRINT-0003. Open **SPRINT-0004** item: Varsavia food list ↔ hero alignment + Wrocław «lampi» typo.

---

## Processed signal

- `management/signals/editorial/review.md` — consumed
