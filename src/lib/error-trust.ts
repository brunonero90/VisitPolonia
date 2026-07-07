export const ERROR_RECOVERY_TRUST_NOTE =
  "Se una pagina non risponde, resta tutto editoriale: nessuna prenotazione diretta, nessun pagamento gestito da VisitPolonia e prezzi sempre da verificare sui partner.";

export function getErrorRecoveryActionLabel(action: "retry" | "home" | "flights") {
  if (action === "retry") {
    return "Riprova a caricare contenuti editoriali senza inviare pagamenti o prenotazioni.";
  }

  if (action === "flights") {
    return "Apri ricerca voli con stime editoriali e verifica finale sui partner.";
  }

  return "Torna alla homepage editoriale VisitPolonia senza prenotazione diretta.";
}
