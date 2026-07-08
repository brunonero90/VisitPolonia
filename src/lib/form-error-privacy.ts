import {
  getEmailPayloadSummary,
  type EmailSourceFlow,
} from "@/lib/email-source-attribution";

type FormErrorFlow = EmailSourceFlow;

const retryNotes: Record<FormErrorFlow, string> = {
  newsletter:
    `Se riprovi, inviamo al servizio newsletter solo ${getEmailPayloadSummary("newsletter")}; nessuna prenotazione o contenuto di viaggio.`,
  budget:
    `Se riprovi, inviamo al servizio email solo ${getEmailPayloadSummary("budget")}; nessun pagamento e nessuna garanzia sul prezzo.`,
  trip:
    `Se riprovi, inviamo al servizio email solo ${getEmailPayloadSummary("trip")}; nessuna prenotazione e nessuna consegna garantita.`,
};

export function getFormErrorPrivacyNote(flow: FormErrorFlow) {
  return retryNotes[flow];
}
