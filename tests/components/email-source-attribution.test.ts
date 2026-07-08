import { describe, expect, it } from "vitest";
import {
  getEmailPayloadSummary,
  getEmailSourceAttributionNote,
} from "@/lib/email-source-attribution";

describe("email source attribution copy", () => {
  it("keeps newsletter source separate from analytics email data", () => {
    const note = getEmailSourceAttributionNote("newsletter");

    expect(getEmailPayloadSummary("newsletter")).toBe(
      "email e fonte modulo (es. homepage)"
    );
    expect(note).toContain(getEmailPayloadSummary("newsletter"));
    expect(note).toContain("solo la fonte");
    expect(note).toContain("mai l'indirizzo email");
  });

  it("explains budget email payload without analytics amounts", () => {
    const note = getEmailSourceAttributionNote("budget");

    expect(getEmailPayloadSummary("budget")).toBe(
      "email, origine, destinazione, durata, stile e intervallo stimato"
    );
    expect(note).toContain(getEmailPayloadSummary("budget"));
    expect(note).toContain("solo origine e destinazione");
    expect(note).toContain("non email o importi");
  });

  it("explains trip email payload without analytics itinerary text", () => {
    const note = getEmailSourceAttributionNote("trip");

    expect(getEmailPayloadSummary("trip")).toBe(
      "email, destinazione, durata, titolo e riepilogo breve, con origine se disponibile"
    );
    expect(note).toContain(getEmailPayloadSummary("trip"));
    expect(note).toContain("solo destinazione");
    expect(note).toContain("non email o testo del viaggio");
  });
});
