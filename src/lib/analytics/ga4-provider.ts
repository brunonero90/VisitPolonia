import type { AnalyticsEvent, AnalyticsProvider } from "./index";

declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "js",
      targetId: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

export type Ga4EventPayload = {
  eventName: string;
  params: Record<string, unknown>;
};

export const REDACTED_ANALYTICS_DIMENSION = "redacted";

const safeAnalyticsDimensionPattern = /^[a-z0-9_./-]+$/i;

export function getSafeAnalyticsDimension(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;

  return safeAnalyticsDimensionPattern.test(trimmed) && trimmed.length <= 120
    ? trimmed
    : REDACTED_ANALYTICS_DIMENSION;
}

function buildGa4Params(
  measurementId: string,
  params: Record<string, unknown>
): Record<string, unknown> {
  return {
    ...Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== undefined)
    ),
    send_to: measurementId,
  };
}

export function getGa4EventPayload(
  event: AnalyticsEvent,
  measurementId: string
): Ga4EventPayload {
  switch (event.type) {
    case "page_view":
      return {
        eventName: "page_view",
        params: buildGa4Params(measurementId, {
          page_path: getSafeAnalyticsDimension(event.path),
        }),
      };
    case "destination":
      return {
        eventName: "view_destination",
        params: buildGa4Params(measurementId, {
          destination_slug: getSafeAnalyticsDimension(event.slug),
        }),
      };
    case "flight_search":
      return {
        eventName: "flight_search",
        params: buildGa4Params(measurementId, {
          origin_id: getSafeAnalyticsDimension(event.originId),
          destination_id: getSafeAnalyticsDimension(event.destinationId),
        }),
      };
    case "trip_planner":
      return {
        eventName: "trip_planner_step",
        params: buildGa4Params(measurementId, {
          step: event.step,
        }),
      };
    case "newsletter":
      return {
        eventName: "newsletter_signup",
        params: buildGa4Params(measurementId, {
          source: getSafeAnalyticsDimension(event.source),
        }),
      };
    case "budget_email_submit":
      return {
        eventName: "budget_email_submit",
        params: buildGa4Params(measurementId, {
          origin_id: getSafeAnalyticsDimension(event.originId),
          destination_id: getSafeAnalyticsDimension(event.destinationId),
        }),
      };
    case "trip_email_submit":
      return {
        eventName: "trip_email_submit",
        params: buildGa4Params(measurementId, {
          destination_slug: getSafeAnalyticsDimension(event.destinationSlug),
        }),
      };
    case "affiliate_click":
      return {
        eventName: "affiliate_click",
        params: buildGa4Params(measurementId, {
          partner: getSafeAnalyticsDimension(event.partner),
          route_id: getSafeAnalyticsDimension(event.routeId),
          page: getSafeAnalyticsDimension(event.page),
        }),
      };
  }
}

export function createGa4Provider(measurementId: string): AnalyticsProvider {
  return {
    track(event: AnalyticsEvent): void {
      if (typeof window === "undefined" || !window.gtag) return;

      const payload = getGa4EventPayload(event, measurementId);
      window.gtag("event", payload.eventName, payload.params);
    },
  };
}

export function loadGa4Script(measurementId: string): void {
  if (typeof window === "undefined" || document.getElementById("ga4-script")) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}
