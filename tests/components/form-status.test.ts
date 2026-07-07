import { describe, expect, it } from "vitest";
import { getFormLiveStatus } from "@/lib/form-status";

const copy = {
  loadingMessage: "Invio in corso.",
  successMessage: "Richiesta inviata.",
};

describe("form live status", () => {
  it("announces loading while a form submits", () => {
    expect(
      getFormLiveStatus({ ...copy, isSubmitting: true, isSuccess: false })
    ).toBe("Invio in corso.");
  });

  it("announces success after completion", () => {
    expect(
      getFormLiveStatus({ ...copy, isSubmitting: false, isSuccess: true })
    ).toBe("Richiesta inviata.");
  });

  it("stays quiet when an alert already handles errors", () => {
    expect(
      getFormLiveStatus({
        ...copy,
        isSubmitting: false,
        isSuccess: false,
        hasError: true,
      })
    ).toBe("");
  });

  it("stays quiet while idle", () => {
    expect(
      getFormLiveStatus({ ...copy, isSubmitting: false, isSuccess: false })
    ).toBe("");
  });
});
