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

export function createGa4Provider(measurementId: string): AnalyticsProvider {
  return {
    track(event: AnalyticsEvent): void {
      if (typeof window === "undefined" || !window.gtag) return;

      switch (event.type) {
        case "page_view":
          window.gtag("event", "page_view", {
            page_path: event.path,
            send_to: measurementId,
          });
          break;
        case "destination":
          window.gtag("event", "view_destination", {
            destination_slug: event.slug,
            send_to: measurementId,
          });
          break;
        case "flight_search":
          window.gtag("event", "flight_search", {
            origin_id: event.originId,
            destination_id: event.destinationId,
            send_to: measurementId,
          });
          break;
        case "trip_planner":
          window.gtag("event", "trip_planner_step", {
            step: event.step,
            send_to: measurementId,
          });
          break;
        case "newsletter":
          window.gtag("event", "newsletter_signup", {
            source: event.source,
            send_to: measurementId,
          });
          break;
        case "budget_email_submit":
          window.gtag("event", "budget_email_submit", {
            origin_id: event.originId,
            destination_id: event.destinationId,
            send_to: measurementId,
          });
          break;
        case "trip_email_submit":
          window.gtag("event", "trip_email_submit", {
            destination_slug: event.destinationSlug,
            send_to: measurementId,
          });
          break;
        case "affiliate_click":
          window.gtag("event", "affiliate_click", {
            partner: event.partner,
            route_id: event.routeId,
            page: event.page,
            send_to: measurementId,
          });
          break;
        default:
          break;
      }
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
