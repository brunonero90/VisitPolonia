import { describe, expect, it } from "vitest";
import {
  ERROR_RECOVERY_TRUST_NOTE,
  getErrorRecoveryActionLabel,
} from "@/lib/error-trust";

describe("error recovery trust copy", () => {
  it("keeps recovery states aligned with no-booking and partner-price promises", () => {
    expect(ERROR_RECOVERY_TRUST_NOTE).toContain("tutto editoriale");
    expect(ERROR_RECOVERY_TRUST_NOTE).toContain("nessuna prenotazione diretta");
    expect(ERROR_RECOVERY_TRUST_NOTE).toContain("nessun pagamento");
    expect(ERROR_RECOVERY_TRUST_NOTE).toContain("prezzi sempre da verificare");
    expect(ERROR_RECOVERY_TRUST_NOTE).toContain("partner");
  });

  it("labels retry and navigation actions with safe recovery context", () => {
    expect(getErrorRecoveryActionLabel("retry")).toContain(
      "senza inviare pagamenti"
    );
    expect(getErrorRecoveryActionLabel("home")).toContain(
      "senza prenotazione diretta"
    );
    expect(getErrorRecoveryActionLabel("flights")).toContain(
      "verifica finale sui partner"
    );
  });
});
