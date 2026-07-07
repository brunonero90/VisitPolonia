import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale, Waves, Building2, Droplets, Landmark } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import {
  COMPARISON_CTA_TRUST_NOTE,
  getComparisonCardDescriptionId,
  getComparisonCardHeadingId,
  getComparisonCtaTrustDescription,
} from "@/lib/comparison-semantics";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "Confronta la Polonia con altre mete";
const description =
  "Confronti onesti tra Polonia e altre destinazioni europee per viaggiatori italiani: Croazia, Praga, Budapest e Vienna. Senza propaganda — ogni meta ha punti di forza reali.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "confronta destinazioni polonia",
    "polonia vs croazia praga budapest vienna",
    "confronto vacanze polonia",
  ],
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  alternates: {
    canonical: `${siteConfig.url}/confronta`,
  },
};

const comparisons = [
  {
    href: "/confronta/polonia-vs-croazia",
    title: "Polonia vs Croazia",
    angle: "Mare Adriatico e isole vs città storiche e natura baltica",
    icon: Waves,
  },
  {
    href: "/confronta/polonia-vs-praga",
    title: "Polonia vs Praga",
    angle: "City break compatto vs itinerario multi-città",
    icon: Building2,
  },
  {
    href: "/confronta/polonia-vs-budapest",
    title: "Polonia vs Budapest",
    angle: "Terme, Danubio e nightlife vs varietà geografica",
    icon: Droplets,
  },
  {
    href: "/confronta/polonia-vs-vienna",
    title: "Polonia vs Vienna",
    angle: "Capitale imperiale e musei vs itinerario multi-città",
    icon: Landmark,
  },
] as const;

export default function ConfrontaHubPage() {
  return (
    <div className="bg-cream">
      <section
        className="border-b border-border bg-charcoal py-12 text-white md:py-16"
        aria-labelledby="comparison-hub-title"
        aria-describedby="comparison-hub-intro"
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
              id="comparison-hub-title"
              className="font-heading text-3xl font-semibold md:text-4xl"
            >
              {title}
            </h1>
            <p
              id="comparison-hub-intro"
              className="mt-4 leading-relaxed text-white/80"
            >
              Stai decidendo dove andare in vacanza? Questi confronti sono
              pensati per aiutarti a scegliere — non per venderti la Polonia a
              tutti i costi. Ogni destinazione ha punti di forza reali; noi ti
              aiutiamo a capire quando ha senso pianificare un viaggio polacco.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="comparison-list-title">
        <Container>
          <h2 id="comparison-list-title" className="sr-only">
            Scegli un confronto
          </h2>
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {comparisons.map((item) => {
              const headingId = getComparisonCardHeadingId(item.href);
              const descriptionId = getComparisonCardDescriptionId(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-border bg-white p-6 shadow-premium transition-all hover:border-gold/40 hover:shadow-premium-lg"
                  aria-labelledby={headingId}
                  aria-describedby={descriptionId}
                >
                  <item.icon className="size-8 text-gold" aria-hidden />
                  <h2
                    id={headingId}
                    className="mt-4 font-heading text-lg font-semibold text-charcoal group-hover:text-polish-red"
                  >
                    {item.title}
                  </h2>
                  <p
                    id={descriptionId}
                    className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground"
                  >
                    {item.angle}
                  </p>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-charcoal"
                    aria-hidden
                  >
                    Leggi il confronto
                    <ArrowRight className="size-4 text-gold transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        className="border-t border-border bg-white py-12 md:py-16"
        aria-labelledby="comparison-budget-title"
        aria-describedby="comparison-budget-trust"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="comparison-budget-title"
              className="font-heading text-2xl font-semibold text-charcoal"
            >
              Hai scelto la Polonia?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Stima il budget del tuo viaggio e confronta le rotte in low-cost
              dall&apos;Italia.
            </p>
            <p
              id="comparison-budget-trust"
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground"
            >
              {COMPARISON_CTA_TRUST_NOTE}
            </p>
            <Link
              href="/strumenti/budget-viaggio-polonia"
              aria-label={getComparisonCtaTrustDescription(
                "Calcola il budget per la Polonia"
              )}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
              )}
            >
              Calcola il budget per la Polonia
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
