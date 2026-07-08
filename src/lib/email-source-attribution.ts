export type EmailSourceFlow = "newsletter" | "budget" | "trip";

const payloadSummaries: Record<EmailSourceFlow, string> = {
  newsletter: "email e fonte modulo (es. homepage)",
  budget: "email, origine, destinazione, durata, stile e intervallo stimato",
  trip: "email, destinazione, durata, titolo e riepilogo breve, con origine se disponibile",
};

const sourceAttributionNotes: Record<EmailSourceFlow, string> = {
  newsletter:
    `Salviamo ${payloadSummaries.newsletter} per gestire l'iscrizione; con consenso analytics registriamo solo la fonte, mai l'indirizzo email.`,
  budget:
    `Salviamo ${payloadSummaries.budget} per inviare il riepilogo; con consenso analytics registriamo solo origine e destinazione, non email o importi.`,
  trip:
    `Salviamo ${payloadSummaries.trip} per inviare il piano; con consenso analytics registriamo solo destinazione, non email o testo del viaggio.`,
};

export function getEmailPayloadSummary(flow: EmailSourceFlow) {
  return payloadSummaries[flow];
}

export function getEmailSourceAttributionNote(flow: EmailSourceFlow) {
  return sourceAttributionNotes[flow];
}
