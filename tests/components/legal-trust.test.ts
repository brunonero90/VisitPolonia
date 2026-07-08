import { describe, expect, it } from "vitest";
import {
  getLegalCrossLinkLabel,
  LEGAL_PRIVACY_NOTE,
  LEGAL_TRUST_NOTE,
  PRIVACY_EMAIL_CONTEXT_ITEMS,
} from "@/lib/legal-trust";

describe("legal trust copy", () => {
  it("keeps legal pages aligned with editorial and no-booking promises", () => {
    expect(LEGAL_TRUST_NOTE).toContain("progetto editoriale");
    expect(LEGAL_TRUST_NOTE).toContain("guide, stime e strumenti");
    expect(LEGAL_TRUST_NOTE).toContain("non vendiamo viaggi");
    expect(LEGAL_TRUST_NOTE).toContain("non gestiamo pagamenti");
    expect(LEGAL_TRUST_NOTE).toContain("non garantiamo prezzi");
  });

  it("summarizes privacy scope across newsletter, email, analytics, and consent", () => {
    expect(LEGAL_PRIVACY_NOTE).toContain("Newsletter");
    expect(LEGAL_PRIVACY_NOTE).toContain("budget via email");
    expect(LEGAL_PRIVACY_NOTE).toContain("itinerari via email");
    expect(LEGAL_PRIVACY_NOTE).toContain("email");
    expect(LEGAL_PRIVACY_NOTE).toContain("analytics");
    expect(LEGAL_PRIVACY_NOTE).toContain("privacy, cookie e GDPR");
  });

  it("keeps Privacy Policy email context aligned with form payload copy", () => {
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS).toHaveLength(3);
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS.map((item) => item.label)).toEqual([
      "Newsletter",
      "Riepilogo budget",
      "Riepilogo itinerario",
    ]);
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS[0].note).toContain(
      "email e fonte modulo"
    );
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS[1].note).toContain(
      "email, origine, destinazione, durata, stile e intervallo stimato"
    );
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS[2].note).toContain(
      "email, destinazione, durata, titolo e riepilogo breve"
    );
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS[1].note).toContain(
      "non email o importi"
    );
    expect(PRIVACY_EMAIL_CONTEXT_ITEMS[2].note).toContain(
      "non email o testo del viaggio"
    );
  });

  it("labels legal cross-links with page-specific trust context", () => {
    expect(getLegalCrossLinkLabel("Privacy Policy", "/privacy")).toContain(
      "dati personali"
    );
    expect(getLegalCrossLinkLabel("Privacy Policy", "/privacy")).toContain(
      "riepiloghi email"
    );
    expect(getLegalCrossLinkLabel("Cookie Policy", "/cookies")).toContain(
      "gestione consenso"
    );
    expect(getLegalCrossLinkLabel("Informativa GDPR", "/gdpr")).toContain(
      "basi giuridiche"
    );
  });
});
