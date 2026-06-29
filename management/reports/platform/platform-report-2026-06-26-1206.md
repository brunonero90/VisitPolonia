# Platform Report — SPRINT-0007 Money Page Editorial Depth

**Date:** 2026-06-26 12:06  
**Sprint:** SPRINT-0007 (P1)  
**Scope:** Unique Italian editorial on top 12 route pages.

---

## Summary

Added `route-editorial.ts` with per-route `emotionalSubtitle` and `whyThisRoute` copy. Integrated into `route-landing-page.tsx` for the 12 highest-intent money pages. Non-enriched routes unchanged.

**Verification:** `npm run build` ✓ (67 pages) · `npm test` 8/8 ✓ · `next start` runtime ✓

---

## Implementation

| File | Change |
|------|--------|
| `src/content/route-editorial.ts` (new) | 12 route entries + `getRouteEditorial()` |
| `src/components/flights/route-landing-page.tsx` | Hero subline below H1; «Perché questa rotta» above calendar |

---

## Enriched routes — copy excerpts

| Route | emotionalSubtitle (first line) | whyThisRoute (first line) |
|-------|-------------------------------|---------------------------|
| milano-krakow | Il Rynek all'alba, il Wawel sul fiume… | Da Malpensa e Orio al Serio partono più collegamenti… |
| milano-warsaw | Varsavia mescola grattacieli moderni… | Milano offre sia voli Ryanair/Wizz verso Modlin… |
| milano-gdansk | Danzica sul Baltico: facciate colorate… | L'estate baltica è breve ma intensa… |
| roma-krakow | Da Fiumicino a Balice in due ore… | Roma ha un buon mix di low-cost e voli di linea… |
| roma-warsaw | La Varsavia che non ti aspetti… | Da Fiumicino e Ciampino i collegamenti… |
| roma-gdansk | Il Baltico a nord… | I voli da Roma verso Danzica sono diretti in alta stagione… |
| napoli-krakow | Dal Vesuvio al Wawel… | Napoli ha voli diretti verso Cracovia… |
| napoli-warsaw | Varsavia dal sud… | I collegamenti Napoli–Varsavia sono diretti… |
| napoli-gdansk | Dal Mediterraneo al Baltico… | Questa rotta richiede di solito uno scalo… |
| bologna-krakow | L'Emilia-Romagna verso la città reale… | Bologna è un aeroporto regionale ben servito… |
| venezia-krakow | Dalla laguna alla piazza più fotografata… | Da Treviso e Venezia Marco Polo i low-cost… |
| palermo-krakow | Dall'isola al continente… | Da Palermo i collegamenti passano quasi sempre per uno scalo… |

---

## Runtime verification (`next start`)

| URL | Status | Editorial |
|-----|--------|-----------|
| `/voli/milano/krakow` | **200** | ✓ subtitle + «Perché questa rotta» |
| `/voli/napoli/warsaw` | **200** | ✓ southern hook (Modlin/Chopin) |
| `/voli/bari/warsaw` | **200** | ✗ no editorial (correct) |
| `/flights` | **200** | regression clear |

---

## Pattern compliance

- H1, affiliate placement, Katowice CTA, disclaimers unchanged
- No price promises in editorial copy
- Napoli-gdansk and palermo-krakow acknowledge scalo reality
- Exactly 12 enriched routes — no scope creep

---

## Remaining limitations

- 36 non-enriched routes still use template-only intros
- Eyebrow «Voli Milano → Cracovia» harmonization deferred (P2)
