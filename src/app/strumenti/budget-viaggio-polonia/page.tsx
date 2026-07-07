import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { BudgetCalculator } from "@/components/tools/budget-calculator";
import { Container } from "@/components/ui/container";
import { getPolandImage } from "@/lib/data/images";
import { siteConfig } from "@/lib/seo";

const budgetOgImage = getPolandImage("gdanskWaterfront", 1200, 90);
const budgetOgAlt = "Case colorate sul fiume Motława a Gdańsk";

export const metadata: Metadata = {
  title: "Budget viaggio Polonia - Calcola quanto costa",
  description:
    "Stima indicativa del costo di un viaggio in Polonia: volo dall'Italia, giorni di soggiorno e stile di viaggio. Nessun prezzo garantito - solo una base per pianificare.",
  keywords: [
    "budget viaggio polonia",
    "quanto costa viaggio polonia",
    "costo vacanza polonia",
    "stima viaggio polonia",
  ],
  openGraph: {
    title: `Budget viaggio Polonia | ${siteConfig.name}`,
    description:
      "Calcola una stima indicativa per il tuo viaggio in Polonia dall'Italia.",
    url: `${siteConfig.url}/strumenti/budget-viaggio-polonia`,
    type: "website",
    images: [{ url: budgetOgImage, width: 1200, height: 630, alt: budgetOgAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Budget viaggio Polonia - Calcola quanto costa",
    description:
      "Stima indicativa del costo di un viaggio in Polonia: volo, soggiorno e stile.",
    images: [{ url: budgetOgImage, alt: budgetOgAlt }],
  },
  alternates: {
    canonical: `${siteConfig.url}/strumenti/budget-viaggio-polonia`,
  },
};

export default function BudgetViaggioPoloniaPage() {
  return (
    <div className="bg-cream">
      <section className="border-b border-border bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex justify-center">
              <Calculator className="size-8 text-gold" />
            </div>
            <h1 className="font-heading text-3xl font-semibold text-charcoal md:text-4xl">
              Quanto costa un viaggio in Polonia?
            </h1>
            <p className="mt-4 text-muted-foreground">
              Una stima indicativa per volo + soggiorno. Non sostituisce un
              preventivo reale - ti aiuta a capire se la meta è nel tuo range
              prima di cercare i voli.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <BudgetCalculator />
        </Container>
      </section>

      <section className="border-t border-border bg-white py-10">
        <Container>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            VisitPolonia non vende pacchetti né garantisce prezzi. Le stime
            combinano bande editoriali sui voli con medie di spesa giornaliera
            tipiche. Per domande legali consulta la{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </p>
        </Container>
      </section>
    </div>
  );
}
