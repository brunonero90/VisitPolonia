import { describe, expect, it } from "vitest";
import {
  getRouteCardImagePolicy,
  ROUTE_CARD_IMAGE_SIZES,
} from "@/components/flights/route-card-image-policy";

describe("route card image policy", () => {
  it("keeps flight cards lazy by default", () => {
    expect(getRouteCardImagePolicy()).toEqual({
      priority: false,
      loading: "lazy",
    });
  });

  it("allows explicit priority without also forcing a lazy loading hint", () => {
    expect(getRouteCardImagePolicy(true)).toEqual({
      priority: true,
      loading: undefined,
    });
  });

  it("uses capped responsive sizes for card images", () => {
    expect(ROUTE_CARD_IMAGE_SIZES).toContain("360px");
    expect(ROUTE_CARD_IMAGE_SIZES).not.toContain("33vw");
  });
});
