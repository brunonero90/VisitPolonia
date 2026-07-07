# Sprint 0097 - Privacy Link Wayfinding Polish

**Sprint Number:** 0097
**Status:** Platform complete - team sign-off pending
**Start:** 2026-07-07
**End:** 2026-07-07 11:10

---

## Sprint Title

**Privacy Link Wayfinding Polish**

---

## Business Goal

Make privacy, cookie, GDPR, newsletter, and footer links help users find consent controls and data-use explanations without confusion or dead ends.

---

## Platform deliverables

| # | Deliverable | Acceptance |
|---|-------------|------------|
| 1 | Audit privacy and consent wayfinding | Highest-impact mismatch selected |
| 2 | Improve focused copy or assertion coverage | Privacy paths become clearer or harder to regress |
| 3 | Preserve legal links and SEO | No link, SEO, or accessibility regression |
| 4 | Gate suite green | lint + test + build/trust as needed |

---

## Definition of done

- [x] Privacy link wayfinding polish landed or documented
- [x] Verification green
- [x] Platform report filed

---

## Platform outcome

- Added `src/lib/privacy-wayfinding.ts` with shared labels for Privacy, Cookie, and GDPR wayfinding.
- Added context-specific `aria-label` copy to cookie banner, newsletter, budget email, and trip email privacy links.
- Added Cookie Policy page wayfinding that explains Privacy = data/newsletter, Cookie = consent/analytics, GDPR = rights/contact.
- Added `tests/components/privacy-wayfinding.test.ts`.

## Verification

- `npm run test -- tests/components/privacy-wayfinding.test.ts` - passed, 1 file / 3 tests
- `npm run lint` - passed
- `npm run test` - passed, 38 files / 135 tests
- `npm run build` - passed, 84/84 pages generated
- `npm run check:trust:full` - passed, 0 broken links, 48/48 routes, 48/48 affiliates, 78/78 smoke URLs
