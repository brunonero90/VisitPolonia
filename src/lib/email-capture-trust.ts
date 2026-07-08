type EmailCaptureFlow = "newsletter" | "budget" | "trip";

interface EmailCaptureTrustInput {
  flow: EmailCaptureFlow;
  isLive: boolean;
}

const liveNotes: Record<EmailCaptureFlow, string> = {
  newsletter:
    "Usiamo l'email per aggiornamenti editoriali su rotte e destinazioni; ogni invio deve permettere disiscrizione o modifica preferenze.",
  budget:
    "Usiamo l'email per questo riepilogo, il link alla rotta e aggiornamenti VisitPolonia; nessun prezzo garantito.",
  trip:
    "Usiamo l'email per questo riepilogo, il link alla guida e aggiornamenti VisitPolonia; nessun prezzo garantito.",
};

const demoNotes: Record<EmailCaptureFlow, string> = {
  newsletter:
    "Modalita demo: registriamo la richiesta; non inviamo newsletter finche il servizio live non gestisce preferenze e disiscrizione.",
  budget:
    "Modalita demo: registriamo la richiesta; con Brevo configurato riceverai il riepilogo della stima.",
  trip:
    "Modalita demo: registriamo la richiesta; con Brevo configurato riceverai il riepilogo dell'itinerario.",
};

export const EMAIL_PROVIDER_DISCLOSURE_NOTE =
  "Invio gestito dal fornitore email configurato (Brevo quando attivo), usato solo per consegna, preferenze e cancellazione.";

export function getEmailCaptureTrustNote({
  flow,
  isLive,
}: EmailCaptureTrustInput) {
  const note = isLive ? liveNotes[flow] : demoNotes[flow];
  return `${note} ${EMAIL_PROVIDER_DISCLOSURE_NOTE}`;
}
