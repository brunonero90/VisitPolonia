import { describe, expect, it } from "vitest";
import {
  getMobileMenuButtonLabel,
  MOBILE_NAV_ID,
  shouldCloseMobileMenuOnKey,
} from "@/lib/mobile-navigation";

describe("mobile navigation policy", () => {
  it("uses a stable aria-controls id", () => {
    expect(MOBILE_NAV_ID).toBe("mobile-navigation");
  });

  it("labels the toggle for open and closed states", () => {
    expect(getMobileMenuButtonLabel(false)).toBe("Apri menu");
    expect(getMobileMenuButtonLabel(true)).toBe("Chiudi menu");
  });

  it("closes only on Escape from keyboard handlers", () => {
    expect(shouldCloseMobileMenuOnKey("Escape")).toBe(true);
    expect(shouldCloseMobileMenuOnKey("Enter")).toBe(false);
    expect(shouldCloseMobileMenuOnKey("Tab")).toBe(false);
  });
});
