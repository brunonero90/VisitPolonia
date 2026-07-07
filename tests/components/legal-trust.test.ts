import { describe, expect, it } from "vitest";
import {
  getLegalCrossLinkLabel,
  LEGAL_PRIVACY_NOTE,
  LEGAL_TRUST_NOTE,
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
    expect(LEGAL_PRIVACY_NOTE).toContain("email");
    expect(LEGAL_PRIVACY_NOTE).toContain("analytics");
    expect(LEGAL_PRIVACY_NOTE).toContain("privacy, cookie e GDPR");
  });

  it("labels legal cross-links with page-specific trust context", () => {
    expect(getLegalCrossLinkLabel("Privacy Policy", "/privacy")).toContain(
      "dati personali"
    );
    expect(getLegalCrossLinkLabel("Cookie Policy", "/cookies")).toContain(
      "gestione consenso"
    );
    expect(getLegalCrossLinkLabel("Informativa GDPR", "/gdpr")).toContain(
      "basi giuridiche"
    );
  });
});
