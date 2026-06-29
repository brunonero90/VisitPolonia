# Platform Signals

Technical observations for the VisitPolonia codebase and infrastructure.

## Examples

- Service layer gaps before enabling a feature flag
- Repository mock → live API migration readiness
- Build or TypeScript failures
- Dependency upgrades and security advisories
- Performance bottlenecks (bundle size, image loading, SSR)
- Error boundary or logging gaps

## When to file

File a signal when something affects **scalability, reliability, or maintainability** — even if no user-visible bug exists yet.

## Links

- Architecture reference: [`ARCHITECTURE.md`](../../../ARCHITECTURE.md)
- Feature flags: `src/config/features.ts`
