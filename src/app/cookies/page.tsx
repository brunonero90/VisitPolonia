import type { Metadata } from "next";
import { CookiePreferenceReset } from "@/components/cookie/cookie-preference-reset";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";
import { legalMeta } from "@/content/legal";
import {
  getGdprPolicyLinkLabel,
  getPrivacyPolicyLinkLabel,
  PRIVACY_WAYFINDING_NOTE,
} from "@/lib/privacy-wayfinding";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Informativa sui cookie di ${legalMeta.siteName}.`,
  alternates: { canonical: `${siteConfig.url}/cookies` },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Cookie Policy">
      <p>
        Questa pagina spiega come {legalMeta.siteName} utilizza cookie e
        tecnologie simili, in conformità alla normativa europea e al GDPR.
      </p>

      <h2>Cosa sono i cookie</h2>
      <p>
        I cookie sono piccoli file di testo salvati sul tuo dispositivo quando
        visiti un sito. Possono essere di sessione o persistenti.
      </p>

      <h2>Cookie che utilizziamo</h2>

      <h3>Cookie essenziali</h3>
      <p>
        Necessari al funzionamento del sito. Includono la memorizzazione della
        tua scelta sul banner cookie (<code>vp-cookie-consent</code> in
        localStorage). Non richiedono consenso.
      </p>

      <h3>Cookie analitici (solo con consenso)</h3>
      <p>
        Se selezioni &ldquo;Accetta tutti&rdquo;, possiamo attivare Google
        Analytics 4 per comprendere come viene usato il sito (pagine visitate,
        eventi di ricerca voli, pianificazione viaggio, iscrizioni newsletter).
        Puoi rifiutare selezionando &ldquo;Solo essenziali&rdquo;.
      </p>

      <h2>Gestione del consenso</h2>
      <p>
        Puoi modificare la scelta riaprendo il banner cookie da questa pagina,
        oppure contattandoci a{" "}
        <a href={`mailto:${legalMeta.contactEmail}`}>
          {legalMeta.contactEmail}
        </a>
        .
      </p>
      <CookiePreferenceReset />

      <h2>Cookie di terze parti</h2>
      <p>
        Immagini da Unsplash e eventuali script analytics possono impostare
        cookie di terze parti secondo le rispettive policy.
      </p>

      <h2>Ulteriori informazioni</h2>
      <p>{PRIVACY_WAYFINDING_NOTE}</p>
      <p>
        Per il trattamento dei dati personali collegato ai cookie, consulta la{" "}
        <a
          href="/privacy"
          aria-label={getPrivacyPolicyLinkLabel("cookie-page")}
        >
          Privacy Policy
        </a>{" "}
        e l&apos;{" "}
        <a href="/gdpr" aria-label={getGdprPolicyLinkLabel()}>
          Informativa GDPR
        </a>.
      </p>
    </LegalPageLayout>
  );
}
