import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { comparisonPoloniaVienna } from "@/content/comparison-polonia-vienna";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { poloniaVsViennaFaq } from "@/lib/comparison-faq-schema";
import {
  COMPARISON_CTA_TRUST_NOTE,
  getComparisonArticleLabel,
  getComparisonBackLinkLabel,
  getComparisonCtaTrustDescription,
  getComparisonSectionHeadingId,
} from "@/lib/comparison-semantics";

export const metadata: Metadata = {
  title: comparisonPoloniaVienna.title,
  description: comparisonPoloniaVienna.description,
  keywords: comparisonPoloniaVienna.keywords,
  openGraph: {
    title: `${comparisonPoloniaVienna.title} | ${siteConfig.name}`,
    description: comparisonPoloniaVienna.description,
  },
  alternates: {
    canonical: `${siteConfig.url}/confronta/polonia-vs-vienna`,
  },
};

export default function PoloniaVsViennaPage() {
  const { title, intro, sections, featuredRoutes, featuredDestinations } =
    comparisonPoloniaVienna;

  return (
    <div className="bg-cream">
      <FaqJsonLd items={poloniaVsViennaFaq} />
      <section
        className="border-b border-border bg-charcoal py-12 text-white md:py-16"
        aria-labelledby="comparison-page-title"
        aria-describedby="comparison-page-intro"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <Scale className="size-5" aria-hidden />
              <span className="text-sm font-medium tracking-widest uppercase">
                Confronto destinazioni
              </span>
            </div>
            <h1
              id="comparison-page-title"
              className="font-heading text-3xl font-semibold md:text-4xl"
            >
              {title}
            </h1>
            <p
              id="comparison-page-intro"
              className="mt-4 leading-relaxed text-white/80"
            >
              {intro}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <article
            className="mx-auto max-w-3xl space-y-12"
            aria-label={getComparisonArticleLabel(title)}
          >
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={getComparisonSectionHeadingId(section.id)}
              >
                <h2
                  id={getComparisonSectionHeadingId(section.id)}
                  className="font-heading text-2xl font-semibold text-charcoal"
                >
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={`${section.id}-${i}`}
                    className="mt-4 leading-relaxed text-muted-foreground"
                  >
                    {section.id === "costo" &&
                    paragraph.includes("calcolatore di budget") ? (
                      <>
                        {paragraph.split("calcolatore di budget")[0]}
                        <Link
                          href="/strumenti/budget-viaggio-polonia"
                          className="font-medium text-charcoal underline-offset-2 hover:underline"
                        >
                          calcolatore di budget
                        </Link>
                        {paragraph.split("calcolatore di budget")[1]}
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </Container>
      </section>

      <section
        className="border-t border-border bg-white py-12 md:py-16"
        aria-labelledby="comparison-planning-title"
        aria-describedby="comparison-planning-trust"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2
              id="comparison-planning-title"
              className="font-heading text-2xl font-semibold text-charcoal"
            >
              Pianifica il viaggio in Polonia
            </h2>
            <p className="mt-3 text-muted-foreground">
              Rotte con stime di volo e guide in italiano:
            </p>
            <p
              id="comparison-planning-trust"
              className="mt-3 text-sm leading-relaxed text-muted-foreground"
            >
              {COMPARISON_CTA_TRUST_NOTE}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {featuredRoutes.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    <ArrowRight className="size-4 text-gold" aria-hidden />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-heading text-lg font-semibold text-charcoal">
              Guide alle città
            </h3>
            <ul className="mt-4 flex flex-wrap gap-4">
              {featuredDestinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4">
              <Link
                href="/confronta"
                className="text-sm font-medium text-muted-foreground underline-offset-2 hover:text-charcoal hover:underline"
                aria-label={getComparisonBackLinkLabel(title)}
              >
                ← Torna a tutti i confronti
              </Link>
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/strumenti/budget-viaggio-polonia"
                  aria-label={getComparisonCtaTrustDescription(
                    "Calcola il budget per la Polonia"
                  )}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
                  )}
                >
                  Calcola il budget per la Polonia
                </Link>
                <Link
                  href="/confronta/polonia-vs-croazia"
                  className="text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                >
                  Confronta anche Polonia vs Croazia
                </Link>
                <Link
                  href="/confronta/polonia-vs-praga"
                  className="text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                >
                  Confronta anche Polonia vs Praga
                </Link>
                <Link
                  href="/confronta/polonia-vs-budapest"
                  className="text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                >
                  Confronta anche Polonia vs Budapest
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
