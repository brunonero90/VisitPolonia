import { describe, expect, it } from "vitest";
import {
  EMAIL_PROVIDER_DISCLOSURE_NOTE,
  getEmailCaptureTrustNote,
} from "@/lib/email-capture-trust";

describe("email capture trust notes", () => {
  it("explains live newsletter capture", () => {
    expect(
      getEmailCaptureTrustNote({ flow: "newsletter", isLive: true })
    ).toContain(
      "Usiamo l'email per aggiornamenti editoriali su rotte e destinazioni; ogni invio deve permettere disiscrizione o modifica preferenze."
    );
    expect(
      getEmailCaptureTrustNote({ flow: "newsletter", isLive: true })
    ).toContain("modifica preferenze");
  });

  it("explains demo newsletter capture", () => {
    const note = getEmailCaptureTrustNote({ flow: "newsletter", isLive: false });

    expect(note).toContain("Modalita demo");
    expect(note).toContain("non inviamo newsletter");
    expect(note).toContain("preferenze e disiscrizione");
  });

  it("keeps provider handling clear without adding form-heavy legal copy", () => {
    expect(EMAIL_PROVIDER_DISCLOSURE_NOTE).toBe(
      "Invio gestito dal fornitore email configurato (Brevo quando attivo), usato solo per consegna, preferenze e cancellazione."
    );

    for (const flow of ["newsletter", "budget", "trip"] as const) {
      expect(getEmailCaptureTrustNote({ flow, isLive: true })).toContain(
        EMAIL_PROVIDER_DISCLOSURE_NOTE
      );
      expect(getEmailCaptureTrustNote({ flow, isLive: false })).toContain(
        EMAIL_PROVIDER_DISCLOSURE_NOTE
      );
    }
  });

  it("keeps budget and trip notes explicit about no guaranteed prices", () => {
    expect(getEmailCaptureTrustNote({ flow: "budget", isLive: true })).toContain(
      "nessun prezzo garantito"
    );
    expect(getEmailCaptureTrustNote({ flow: "trip", isLive: true })).toContain(
      "nessun prezzo garantito"
    );
  });

  it("explains demo delivery for transactional summaries", () => {
    expect(getEmailCaptureTrustNote({ flow: "budget", isLive: false })).toContain(
      "riepilogo della stima"
    );
    expect(getEmailCaptureTrustNote({ flow: "trip", isLive: false })).toContain(
      "riepilogo dell'itinerario"
    );
  });
});
