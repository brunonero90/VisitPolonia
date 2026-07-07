type FormErrorFlow = "newsletter" | "budget" | "trip";

const retryNotes: Record<FormErrorFlow, string> = {
  newsletter:
    "Se riprovi, inviamo solo email e fonte modulo al servizio newsletter; nessuna prenotazione o contenuto di viaggio.",
  budget:
    "Se riprovi, inviamo solo email e dati della stima al servizio email; nessun pagamento e nessuna garanzia sul prezzo.",
  trip:
    "Se riprovi, inviamo solo email e riepilogo itinerario al servizio email; nessuna prenotazione e nessuna consegna garantita.",
};

export function getFormErrorPrivacyNote(flow: FormErrorFlow) {
  return retryNotes[flow];
}
