import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";
import { legalMeta } from "@/content/legal";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Termini di servizio",
  description: `Termini di utilizzo di ${legalMeta.siteName}.`,
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Termini di servizio">
      <p>
        Utilizzando {legalMeta.siteName} accetti i presenti termini. Se non sei
        d&apos;accordo, ti invitiamo a non usare il sito.
      </p>

      <h2>Natura del servizio</h2>
      <p>
        {legalMeta.siteName} è una piattaforma editoriale di informazione e
        pianificazione viaggi. Non siamo un&apos;agenzia di viaggio né un
        intermediario di prenotazione. I prezzi dei voli, hotel e attività
        mostrati sono <strong>stime indicative</strong> salvo diversa indicazione
        esplicita.
      </p>

      <h2>Contenuti e accuratezza</h2>
      <p>
        Facciamo ogni sforzo per mantenere guide e dati aggiornati, ma non
        garantiamo completezza o assenza di errori. Verifica sempre orari,
        prezzi e disponibilità con i fornitori ufficiali prima di prenotare.
      </p>

      <h2>Strumenti in modalità demo</h2>
      <p>
        Alcune funzionalità (pianificazione itinerari, ricerca voli, newsletter)
        possono operare in modalità dimostrativa senza integrazioni live. Non
        costituiscono un&apos;offerta contrattuale né una conferma di
        prenotazione.
      </p>

      <h2>Proprietà intellettuale</h2>
      <p>
        Testi, grafica e marchio {legalMeta.siteName} sono protetti. È
        consentita la condivisione con attribuzione; la riproduzione commerciale
        richiede autorizzazione scritta.
      </p>

      <h2>Limitazione di responsabilità</h2>
      <p>
        {legalMeta.siteName} non è responsabile per decisioni di viaggio basate
        su informazioni del sito, per disservizi di terze parti (compagnie
        aeree, hotel, OTA) né per danni indiretti derivanti dall&apos;uso del
        servizio.
      </p>

      <h2>Collegamenti esterni</h2>
      <p>
        Il sito può contenere link a siti terzi. Non controlliamo i loro
        contenuti né le loro politiche sulla privacy.
      </p>

      <h2>Modifiche</h2>
      <p>
        Possiamo aggiornare questi termini. La data di ultimo aggiornamento è
        indicata in cima alla pagina.
      </p>
    </LegalPageLayout>
  );
}
