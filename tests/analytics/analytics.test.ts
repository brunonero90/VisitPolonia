import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  setAnalyticsProvider,
  trackBudgetEmailSubmit,
  trackNewsletter,
  type AnalyticsEvent,
} from "@/lib/analytics";
import { createGa4Provider } from "@/lib/analytics/ga4-provider";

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
});

describe("GA4 provider", () => {
  it("does nothing safely without browser gtag", () => {
    const provider = createGa4Provider("G-TEST");

    expect(() => provider.track({ type: "newsletter", source: "homepage" })).not.toThrow();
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

    vi.unstubAllGlobals();
  });
});
