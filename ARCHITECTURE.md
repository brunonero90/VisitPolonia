# VisitPolonia — Platform Architecture

Phase 7 introduces a domain-driven layout so live APIs, CMS, auth, and analytics can be added by **swapping implementations**, not rewriting the UI.

## Layer overview

```
┌─────────────────────────────────────────────────────────┐
│  Presentation — app/, components/, features/            │
│  (React, Next.js App Router, no direct API calls)       │
└───────────────────────────┬─────────────────────────────┘
                            │ services only
┌───────────────────────────▼─────────────────────────────┐
│  Services — server/services/                            │
│  Business logic, validation orchestration, analytics      │
└───────────────────────────┬─────────────────────────────┘
                            │ repositories
┌───────────────────────────▼─────────────────────────────┐
│  Repositories — server/repositories/                    │
│  Data access (mock content today, APIs tomorrow)        │
└───────────────────────────┬─────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────┐
│  Content — content/          Types — types/               │
│  Static copy & mock datasets   Canonical domain models    │
└─────────────────────────────────────────────────────────┘
```

## Folder map

| Path | Role |
|------|------|
| `src/app/` | Next.js routes, layouts, `error.tsx` |
| `src/components/` | Presentational UI (unchanged visually) |
| `src/features/` | Feature module barrels (`flights`, `destinations`, …) |
| `src/server/services/` | Service interfaces + mock implementations |
| `src/server/repositories/` | Repository interfaces + mock data readers |
| `src/server/api/clients/` | External API **interfaces only** (Amadeus, Skyscanner, …) |
| `src/content/` | Static text, images config, mock datasets |
| `src/config/` | Theme, brand, SEO, navigation, feature flags, API endpoints |
| `src/types/` | Domain TypeScript models |
| `src/lib/validation/` | Zod schemas |
| `src/lib/analytics/` | Analytics abstraction (`console.log` in dev) |
| `src/lib/logger/` | Centralized logger |
| `src/lib/data/` | **Shims** — re-export `@/content/*` for backward compatibility |
| `src/generated/` | Future auto-generated types (OpenAPI, CMS) |
| `tests/` | Vitest unit tests |

## Dependency rules

1. **UI** (`components/`, `app/`) may import `services`, `config`, `content`, `types`, `lib/*`, `hooks`, `utils`.
2. **UI must not** import `server/repositories` or `server/api/clients` directly.
3. **Services** may import repositories, validation, types, content, config, analytics, logger.
4. **Repositories** may import `content/` and `types/` only.
5. **API clients** are interfaces — no HTTP logic until feature flags enable live integrations.
6. **Content** must not import from `components/` or `app/`.

## Services

| Service | Interface | Mock impl | Responsibility |
|---------|-----------|-----------|----------------|
| `FlightService` | `IFlightService` | `MockFlightService` | Routes, search, disclaimers |
| `DestinationService` | `IDestinationService` | `MockDestinationService` | List/get/search destinations |
| `ItineraryService` | `IItineraryService` | `MockItineraryService` | Trip planner output |
| `SearchService` | `ISearchService` | `MockSearchService` | Global search (cities, food, guides, flights, experiences) |
| `ImageService` | `IImageService` | `MockImageService` | Unsplash URL helpers |
| `NewsletterService` | `INewsletterService` | `MockNewsletterService` | Email capture |
| `HeroService` | `IHeroService` | `MockHeroService` | Seasonal hero content |

Singletons are exported from `src/server/services/index.ts`.

## Repositories

| Repository | Data source today |
|------------|-------------------|
| `DestinationRepository` | `content/destinations`, `content/destination-guides` |
| `FlightRepository` | `content/flight-routes` |
| `GuideRepository` | `content/destination-guides` |
| `HotelRepository` | Inline mock hotels + `content/images` |

## Feature flags

Defined in `src/config/features.ts`. All default to `false`:

- `LIVE_FLIGHTS`, `LIVE_HOTELS`, `LIVE_AI`, `LIVE_SEARCH`
- `BLOG`, `COMMUNITY`, `AUTH`

Use `isFeatureEnabled("LIVE_FLIGHTS")` when wiring real API clients.

## Validation (Zod)

Schemas in `src/lib/validation/schemas.ts`:

- `newsletterSchema` — newsletter signup
- `tripPlannerSchema` — AI trip designer form
- `flightSearchSchema` — flight filters
- `destinationParamsSchema` — `/destinations/[slug]` params

## Analytics

`src/lib/analytics/index.ts` exposes:

- `trackPageView`, `trackDestination`, `trackFlightSearch`, `trackTripPlanner`, `trackNewsletter`

Replace `ConsoleAnalyticsProvider` with GA4, PostHog, or Mixpanel via `setAnalyticsProvider()`.

## How to add a new destination

1. Add entry to `src/content/destinations.ts`.
2. Add full guide to `src/content/destination-guides.ts`.
3. Add image keys in `src/content/images.ts` (`CITY_IMAGES`, `POLAND_IMAGES`).
4. Add flight routes in `src/content/flight-routes.ts` if applicable.
5. Rebuild — `generateStaticParams` picks up the new slug automatically.

No service or repository changes required while using mock data.

## How to replace mocks with live APIs

### Flights example

1. Set `LIVE_FLIGHTS: true` in `src/config/features.ts`.
2. Implement `AmadeusClient` or `SkyscannerClient` in `src/server/api/clients/`.
3. Create `ApiFlightRepository` implementing `IFlightRepository`.
4. Create `LiveFlightService` implementing `IFlightService`.
5. Swap the singleton in `src/server/services/index.ts`:

```ts
export const flightService = isFeatureEnabled("LIVE_FLIGHTS")
  ? new LiveFlightService(apiFlightRepository)
  : new MockFlightService();
```

UI components keep calling `flightService` — zero visual changes.

### Same pattern for hotels, AI, search, auth

Repository → Service → swap singleton behind feature flag.

## Testing

```bash
npm test          # Vitest unit tests
npm run build     # Production build
```

Tests live in `tests/` (validation, repositories, services).

## Error handling

- `src/features/shared/components/error-boundary.tsx` — React error boundary
- `src/app/error.tsx` — Next.js route-level fallback
- `src/lib/logger/` — structured console logging

## Performance notes

- Route-level code splitting is handled by Next.js App Router.
- Feature barrels in `src/features/` prepare for `next/dynamic` lazy imports.
- Image URLs centralized in `content/images.ts` for prefetch strategies.

## Migration from Phase 6

Existing imports like `@/lib/data/destinations` still work via re-export shims. New code should prefer:

- `@/content/*` for static data
- `@/server/services` for business logic
- `@/config/*` for site configuration
