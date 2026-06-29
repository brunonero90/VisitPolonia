# QA Signals

Quality and verification observations.

## Examples

- Visual regression on homepage or destination pages
- Broken links or 404 routes
- Form validation edge cases (newsletter, trip planner, flight search)
- Test failures or missing coverage in `tests/`
- Accessibility issues (contrast, keyboard nav, aria labels)
- Cross-browser or mobile layout problems

## When to file

File a signal when behavior **deviates from expected** or when acceptance criteria for a phase were not fully met.

## Verification baseline

Before closing a platform phase, confirm:

- `npm run build` passes
- `npm test` passes
- Zero intentional UI regressions on key routes (`/`, `/flights`, `/destinations/*`, `/trip-designer`)
