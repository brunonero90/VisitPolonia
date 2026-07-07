import { describe, expect, it } from "vitest";
import { getFormErrorPrivacyNote } from "@/lib/form-error-privacy";

describe("form error privacy copy", () => {
  it("explains newsletter retry without travel content or booking claims", () => {
    const note = getFormErrorPrivacyNote("newsletter");

    expect(note).toContain("solo email e fonte modulo");
    expect(note).toContain("servizio newsletter");
    expect(note).toContain("nessuna prenotazione");
    expect(note).toContain("contenuto di viaggio");
  });

  it("explains budget retry without payment or guaranteed-price claims", () => {
    const note = getFormErrorPrivacyNote("budget");

    expect(note).toContain("solo email e dati della stima");
    expect(note).toContain("servizio email");
    expect(note).toContain("nessun pagamento");
    expect(note).toContain("nessuna garanzia sul prezzo");
  });

  it("explains trip retry without booking or guaranteed-delivery claims", () => {
    const note = getFormErrorPrivacyNote("trip");

    expect(note).toContain("solo email e riepilogo itinerario");
    expect(note).toContain("servizio email");
    expect(note).toContain("nessuna prenotazione");
    expect(note).toContain("nessuna consegna garantita");
  });
});
