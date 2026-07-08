import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";
import { legalMeta } from "@/content/legal";
import { LEGAL_PROVIDER_CONTEXT_ITEMS } from "@/lib/legal-trust";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Informativa GDPR",
  description: `Diritti e trattamento dati personali su ${legalMeta.siteName}.`,
  alternates: { canonical: `${siteConfig.url}/gdpr` },
};

export default function GdprPage() {
  return (
    <LegalPageLayout title="Informativa GDPR">
      <p>
        Questa informativa integra la Privacy Policy con i dettagli richiesti
        dal Regolamento Generale sulla Protezione dei Dati (GDPR) per i
        visitatori dell&apos;Unione Europea.
      </p>

      <h2>Titolare e contatto</h2>
      <p>
        Titolare: {legalMeta.siteName}. Email:{" "}
        <a href={`mailto:${legalMeta.contactEmail}`}>
          {legalMeta.contactEmail}
        </a>
        .
      </p>

      <h2>Categorie di dati</h2>
      <ul>
        <li>Dati di contatto (email) per newsletter e comunicazioni.</li>
        <li>
          Dati tecnici di navigazione (indirizzo IP, user agent, pagine
          visitate) tramite analytics, solo con consenso.
        </li>
        <li>
          Preferenze cookie memorizzate localmente sul dispositivo.
        </li>
      </ul>

      <h2>Finalità del trattamento</h2>
      <ol>
        <li>Fornire contenuti editoriali e strumenti di pianificazione.</li>
        <li>Inviare comunicazioni newsletter previo consenso.</li>
        <li>Migliorare il sito tramite statistiche aggregate (con consenso).</li>
        <li>Rispondere a richieste e reclami.</li>
      </ol>

      <h2>Base giuridica</h2>
      <ul>
        <li>Consenso (art. 6.1.a GDPR) — newsletter, cookie analitici.</li>
        <li>
          Legittimo interesse (art. 6.1.f) — sicurezza, funzionamento tecnico,
          risposta a richieste.
        </li>
      </ul>

      <h2>Diritti dell&apos;interessato</h2>
      <p>Hai diritto a:</p>
      <ul>
        <li>Accesso ai tuoi dati personali</li>
        <li>Rettifica di dati inesatti</li>
        <li>Cancellazione (&ldquo;diritto all&apos;oblio&rdquo;)</li>
        <li>Limitazione del trattamento</li>
        <li>Portabilità dei dati</li>
        <li>Opposizione al trattamento basato su legittimo interesse</li>
        <li>Revoca del consenso in qualsiasi momento</li>
      </ul>
      <p>
        Per esercitare i diritti:{" "}
        <a href={`mailto:${legalMeta.contactEmail}`}>
          {legalMeta.contactEmail}
        </a>
        . Risponderemo entro 30 giorni.
      </p>

      <h2>Reclamo all&apos;autorità</h2>
      <p>
        Puoi presentare reclamo al Garante per la Protezione dei Dati Personali
        (www.garanteprivacy.it) se ritieni che il trattamento violi il GDPR.
      </p>

      <h2>Trasferimenti extra-UE</h2>
      <p>
        Alcuni fornitori possono trattare dati negli Stati Uniti o in altri
        paesi. Adottiamo Clausole Contrattuali Standard o altri meccanismi di
        adeguatezza ove applicabili.
      </p>
      <ul>
        {LEGAL_PROVIDER_CONTEXT_ITEMS.map((item) => (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.note}
          </li>
        ))}
      </ul>
    </LegalPageLayout>
  );
}
