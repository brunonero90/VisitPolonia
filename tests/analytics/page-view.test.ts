import { describe, expect, it } from "vitest";
import { shouldTrackPageView } from "@/lib/analytics/page-view";

describe("page view tracking state", () => {
  it("tracks the first eligible page", () => {
    expect(shouldTrackPageView(null, "/flights")).toBe(true);
  });

  it("dedupes repeated consent events on the same path", () => {
    expect(shouldTrackPageView("/flights", "/flights")).toBe(false);
  });

  it("tracks client navigations after a path change", () => {
    expect(shouldTrackPageView("/flights", "/destinations/krakow")).toBe(true);
  });
});
