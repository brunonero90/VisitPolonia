export type AnalyticsEvent =
  | { type: "page_view"; path: string }
  | { type: "destination"; slug: string }
  | { type: "flight_search"; originId?: string; destinationId?: string }
  | { type: "trip_planner"; step: number }
  | { type: "newsletter"; source: string }
  | { type: "budget_email_submit"; originId: string; destinationId: string }
  | { type: "trip_email_submit"; destinationSlug: string }
  | { type: "affiliate_click"; partner: string; routeId?: string; page?: string };

export interface AnalyticsProvider {
  track(event: AnalyticsEvent): void;
}

class ConsoleAnalyticsProvider implements AnalyticsProvider {
  track(event: AnalyticsEvent): void {
    if (process.env.NODE_ENV === "production") return;
    console.log("[analytics]", event.type, event);
  }
}

let provider: AnalyticsProvider = new ConsoleAnalyticsProvider();

export function setAnalyticsProvider(next: AnalyticsProvider): void {
  provider = next;
}

export function trackPageView(path: string): void {
  provider.track({ type: "page_view", path });
}

export function trackDestination(slug: string): void {
  provider.track({ type: "destination", slug });
}

export function trackFlightSearch(
  originId?: string,
  destinationId?: string
): void {
  provider.track({ type: "flight_search", originId, destinationId });
}

export function trackTripPlanner(step: number): void {
  provider.track({ type: "trip_planner", step });
}

export function trackNewsletter(source = "homepage"): void {
  provider.track({ type: "newsletter", source });
}

export function trackBudgetEmailSubmit(
  originId: string,
  destinationId: string
): void {
  provider.track({ type: "budget_email_submit", originId, destinationId });
}

export function trackTripEmailSubmit(destinationSlug: string): void {
  provider.track({ type: "trip_email_submit", destinationSlug });
}

export function trackAffiliateClick(
  partner: string,
  routeId?: string,
  page?: string
): void {
  provider.track({ type: "affiliate_click", partner, routeId, page });
}
