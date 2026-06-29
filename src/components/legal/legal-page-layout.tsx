import Link from "next/link";
import { Container } from "@/components/ui/container";
import { legalMeta } from "@/content/legal";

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
          {children}
          <hr />
          <p className="text-sm">
            Per domande:{" "}
            <a href={`mailto:${legalMeta.contactEmail}`}>
              {legalMeta.contactEmail}
            </a>
            . Consulta anche{" "}
            <Link href="/privacy">Privacy Policy</Link>,{" "}
            <Link href="/cookies">Cookie Policy</Link> e{" "}
            <Link href="/gdpr">Informativa GDPR</Link>.
          </p>
        </article>
      </Container>
    </div>
  );
}
