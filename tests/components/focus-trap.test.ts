import { describe, expect, it } from "vitest";
import { FOCUSABLE_SELECTOR, getFocusTrapTargetIndex } from "@/lib/focus-trap";

describe("focus trap policy", () => {
  it("wraps backward focus from the first item to the last", () => {
    expect(getFocusTrapTargetIndex(0, "backward", 4)).toBe(3);
  });

  it("wraps forward focus from the last item to the first", () => {
    expect(getFocusTrapTargetIndex(3, "forward", 4)).toBe(0);
  });

  it("does not interrupt normal tab movement inside the container", () => {
    expect(getFocusTrapTargetIndex(1, "forward", 4)).toBeNull();
    expect(getFocusTrapTargetIndex(2, "backward", 4)).toBeNull();
  });

  it("targets common interactive elements", () => {
    expect(FOCUSABLE_SELECTOR).toContain("button:not([disabled])");
    expect(FOCUSABLE_SELECTOR).toContain("a[href]");
  });
});
