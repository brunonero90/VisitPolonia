import Link from "next/link";
import { Container } from "@/components/ui/container";
import { legalMeta } from "@/content/legal";
import {
  LEGAL_CONSENT_ROUTE_LINKS,
  getLegalCrossLinkLabel,
  LEGAL_PRIVACY_NOTE,
  LEGAL_TRUST_NOTE,
} from "@/lib/legal-trust";

interface LegalPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

function getLegalLinkSeparator(index: number) {
  if (index === 0) return "";
  return index === LEGAL_CONSENT_ROUTE_LINKS.length - 1 ? " e " : ", ";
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
            {LEGAL_CONSENT_ROUTE_LINKS.map((link, index) => (
              <span key={link.href}>
                {getLegalLinkSeparator(index)}
                <Link
                  href={link.href}
                  aria-label={getLegalCrossLinkLabel(link.label, link.href)}
                >
                  {link.label}
                </Link>
              </span>
            ))}
            .
          </p>
        </article>
      </Container>
    </div>
  );
}
