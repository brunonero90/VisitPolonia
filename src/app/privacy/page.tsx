import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";
import { legalMeta } from "@/content/legal";
import {
  LEGAL_PROVIDER_CONTEXT_ITEMS,
  PRIVACY_EMAIL_CONTEXT_ITEMS,
} from "@/lib/legal-trust";
import {
  getCookiePolicyLinkLabel,
  PRIVACY_COOKIE_CONSENT_NOTE,
} from "@/lib/privacy-wayfinding";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Informativa sulla privacy di ${legalMeta.siteName}.`,
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy">
      <p>
        {legalMeta.siteName} ({legalMeta.siteUrl}) è un sito editoriale di
        viaggio che fornisce guide, stime di volo e strumenti di pianificazione
        per viaggiatori italiani in Polonia. Questa informativa descrive come
        trattiamo i dati personali in conformità al Regolamento (UE) 2016/679
        (GDPR).
      </p>

      <h2>Titolare del trattamento</h2>
      <p>
        Titolare: {legalMeta.siteName}. Contatto:{" "}
        <a href={`mailto:${legalMeta.contactEmail}`}>{legalMeta.contactEmail}</a>
        .
      </p>

      <h2>Dati che raccogliamo</h2>
      <ul>
        {PRIVACY_EMAIL_CONTEXT_ITEMS.map((item) => (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.note}
          </li>
        ))}
        <li>
          <strong>Cookie e analytics:</strong> {PRIVACY_COOKIE_CONSENT_NOTE}{" "}
          <a
            href="/cookies"
            aria-label={getCookiePolicyLinkLabel("privacy-page")}
          >
            Apri Cookie Policy
          </a>
          .
        </li>
        <li>
          <strong>Comunicazioni:</strong> contenuto delle email che ci invii
          volontariamente.
        </li>
      </ul>

      <h2>Finalità e base giuridica</h2>
      <ul>
        <li>
          Erogazione del sito e risposta alle richieste — legittimo interesse /
          esecuzione di misure precontrattuali.
        </li>
        <li>
          Newsletter — consenso esplicito, revocabile in qualsiasi momento.
        </li>
        <li>
          Analytics — consenso tramite banner cookie, revocabile.
        </li>
      </ul>

      <h2>Conservazione</h2>
      <p>
        Conserviamo i dati solo per il tempo necessario alle finalità indicate
        o per obblighi di legge. Le iscrizioni newsletter vengono eliminate su
        richiesta di cancellazione.
      </p>

      <h2>Diritti dell&apos;interessato</h2>
      <p>
        Hai diritto di accesso, rettifica, cancellazione, limitazione,
        portabilità e opposizione. Puoi revocare il consenso senza pregiudicare
        la liceità del trattamento precedente. Per esercitare i diritti scrivi a{" "}
        <a href={`mailto:${legalMeta.contactEmail}`}>
          {legalMeta.contactEmail}
        </a>
        . Hai diritto di reclamo al Garante per la protezione dei dati
        personali.
      </p>

      <h2>Trasferimenti e fornitori</h2>
      <p>
        Possiamo usare fornitori di hosting, email e analytics che trattano dati
        nell&apos;UE o in paesi con adeguate garanzie. I contratti con i fornitori
        includono clausole di protezione dati ove richiesto.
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
