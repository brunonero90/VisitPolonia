import Link from "next/link";
import { Container } from "@/components/ui/container";
import { legalMeta } from "@/content/legal";
import {
  getLegalCrossLinkLabel,
  LEGAL_PRIVACY_NOTE,
  LEGAL_TRUST_NOTE,
} from "@/lib/legal-trust";

interface LegalPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function LegalPageLayout({ title, children }: LegalPageLayoutProps) {
  return (
    <div className="bg-cream py-16 md:py-24">
      <Container>
        <article className="prose prose-neutral mx-auto max-w-3xl prose-headings:font-heading prose-headings:text-charcoal prose-p:text-muted-foreground prose-li:text-muted-foreground prose-a:text-charcoal">
          <p className="text-sm text-muted-foreground">
            Ultimo aggiornamento: {legalMeta.lastUpdated}
          </p>
          <h1>{title}</h1>
          <section
            className="not-prose my-8 rounded-lg border border-border bg-white p-5 text-sm leading-relaxed text-muted-foreground shadow-sm"
            aria-labelledby="legal-trust-title"
          >
            <h2
              id="legal-trust-title"
              className="mb-2 font-heading text-base font-semibold text-charcoal"
            >
              Promessa di trasparenza
            </h2>
            <p>{LEGAL_TRUST_NOTE}</p>
            <p className="mt-2">{LEGAL_PRIVACY_NOTE}</p>
          </section>
          {children}
          <hr />
          <p className="text-sm">
            Per domande:{" "}
            <a href={`mailto:${legalMeta.contactEmail}`}>
              {legalMeta.contactEmail}
            </a>
            . Consulta anche{" "}
            <Link
              href="/privacy"
              aria-label={getLegalCrossLinkLabel("Privacy Policy", "/privacy")}
            >
              Privacy Policy
            </Link>
            ,{" "}
            <Link
              href="/cookies"
              aria-label={getLegalCrossLinkLabel("Cookie Policy", "/cookies")}
            >
              Cookie Policy
            </Link>{" "}
            e{" "}
            <Link
              href="/gdpr"
              aria-label={getLegalCrossLinkLabel("Informativa GDPR", "/gdpr")}
            >
              Informativa GDPR
            </Link>
            .
          </p>
        </article>
      </Container>
    </div>
  );
}
