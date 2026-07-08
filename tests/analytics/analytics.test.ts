import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  trackAffiliateClick,
  setAnalyticsProvider,
  trackBudgetEmailSubmit,
  trackFlightSearch,
  trackNewsletter,
  trackTripEmailSubmit,
  type AnalyticsEvent,
} from "@/lib/analytics";
import {
  createGa4Provider,
  getGa4EventPayload,
  getSafeAnalyticsDimension,
  REDACTED_ANALYTICS_DIMENSION,
} from "@/lib/analytics/ga4-provider";

describe("analytics event helpers", () => {
  const events: AnalyticsEvent[] = [];

  beforeEach(() => {
    events.length = 0;
    setAnalyticsProvider({
      track(event) {
        events.push(event);
      },
    });
  });

  it("tracks newsletter signup without email PII", () => {
    trackNewsletter("homepage");

    expect(events).toEqual([{ type: "newsletter", source: "homepage" }]);
    expect(JSON.stringify(events)).not.toContain("@");
  });

  it("tracks budget conversion dimensions", () => {
    trackBudgetEmailSubmit("milano", "krakow");

    expect(events).toEqual([
      {
        type: "budget_email_submit",
        originId: "milano",
        destinationId: "krakow",
      },
    ]);
  });

  it("tracks form and partner conversions with technical dimensions only", () => {
    trackTripEmailSubmit("gdansk");
    trackAffiliateClick("skyscanner", "milano-krakow", "route-card");
    trackFlightSearch("roma", "warsaw");

    expect(events).toEqual([
      { type: "trip_email_submit", destinationSlug: "gdansk" },
      {
        type: "affiliate_click",
        partner: "skyscanner",
        routeId: "milano-krakow",
        page: "route-card",
      },
      { type: "flight_search", originId: "roma", destinationId: "warsaw" },
    ]);
    expect(JSON.stringify(events)).not.toContain("alice@example.com");
  });
});

describe("GA4 provider", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does nothing safely without browser gtag", () => {
    const provider = createGa4Provider("G-TEST");

    expect(() =>
      provider.track({ type: "newsletter", source: "homepage" })
    ).not.toThrow();
  });

  it("maps newsletter source without email payload", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });

    createGa4Provider("G-TEST").track({
      type: "newsletter",
      source: "homepage",
    });

    expect(gtag).toHaveBeenCalledWith("event", "newsletter_signup", {
      source: "homepage",
      send_to: "G-TEST",
    });
    expect(JSON.stringify(gtag.mock.calls)).not.toContain("@");
  });

  it("maps every GA4 event to allowed technical payload fields", () => {
    const payloads = [
      getGa4EventPayload({ type: "page_view", path: "/privacy" }, "G-TEST"),
      getGa4EventPayload({ type: "destination", slug: "krakow" }, "G-TEST"),
      getGa4EventPayload(
        { type: "flight_search", originId: "milano", destinationId: "gdansk" },
        "G-TEST"
      ),
      getGa4EventPayload({ type: "trip_planner", step: 2 }, "G-TEST"),
      getGa4EventPayload({ type: "newsletter", source: "homepage" }, "G-TEST"),
      getGa4EventPayload(
        {
          type: "budget_email_submit",
          originId: "roma",
          destinationId: "warsaw",
        },
        "G-TEST"
      ),
      getGa4EventPayload(
        { type: "trip_email_submit", destinationSlug: "wroclaw" },
        "G-TEST"
      ),
      getGa4EventPayload(
        {
          type: "affiliate_click",
          partner: "skyscanner",
          routeId: "napoli-krakow",
          page: "route-card",
        },
        "G-TEST"
      ),
    ];

    expect(payloads).toEqual([
      {
        eventName: "page_view",
        params: { page_path: "/privacy", send_to: "G-TEST" },
      },
      {
        eventName: "view_destination",
        params: { destination_slug: "krakow", send_to: "G-TEST" },
      },
      {
        eventName: "flight_search",
        params: {
          origin_id: "milano",
          destination_id: "gdansk",
          send_to: "G-TEST",
        },
      },
      {
        eventName: "trip_planner_step",
        params: { step: 2, send_to: "G-TEST" },
      },
      {
        eventName: "newsletter_signup",
        params: { source: "homepage", send_to: "G-TEST" },
      },
      {
        eventName: "budget_email_submit",
        params: {
          origin_id: "roma",
          destination_id: "warsaw",
          send_to: "G-TEST",
        },
      },
      {
        eventName: "trip_email_submit",
        params: { destination_slug: "wroclaw", send_to: "G-TEST" },
      },
      {
        eventName: "affiliate_click",
        params: {
          partner: "skyscanner",
          route_id: "napoli-krakow",
          page: "route-card",
          send_to: "G-TEST",
        },
      },
    ]);

    for (const payload of payloads) {
      expect(Object.keys(payload.params)).not.toEqual(
        expect.arrayContaining([
          "email",
          "title",
          "summary",
          "amount",
          "price",
          "budget",
          "itinerary",
        ])
      );
    }
  });

  it("redacts unsafe free-text analytics dimensions before GA4", () => {
    expect(getSafeAnalyticsDimension("milano-krakow")).toBe("milano-krakow");
    expect(getSafeAnalyticsDimension("/voli/milano/krakow")).toBe(
      "/voli/milano/krakow"
    );
    expect(getSafeAnalyticsDimension("alice@example.com")).toBe(
      REDACTED_ANALYTICS_DIMENSION
    );
    expect(getSafeAnalyticsDimension("Weekend title with spaces")).toBe(
      REDACTED_ANALYTICS_DIMENSION
    );

    expect(
      getGa4EventPayload(
        { type: "newsletter", source: "alice@example.com" },
        "G-TEST"
      ).params
    ).toEqual({ source: REDACTED_ANALYTICS_DIMENSION, send_to: "G-TEST" });
  });
});
