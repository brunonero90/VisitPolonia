"use client";

import {
  Wallet,
  Shield,
  UtensilsCrossed,
  Landmark,
  Trees,
  Baby,
  Plane,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/fade-in";

const reasons = [
  {
    icon: Wallet,
    title: "Accessibile",
    description:
      "Voli low-cost spesso da poche decine di euro in bassa stagione. Hotel e ristoranti di qualità spesso costano meno che in molte città italiane.",
  },
  {
    icon: Shield,
    title: "Sicura",
    description:
      "Tra i paesi più sicuri d'Europa. Sentiti a casa passeggiando per le strade illuminate di notte.",
  },
  {
    icon: UtensilsCrossed,
    title: "Cucina sorprendente",
    description:
      "Una cucina ricca e sorprendente che conquista ogni italiano. Dal pierogi al bigos, ogni piatto è un'avventura.",
  },
  {
    icon: Landmark,
    title: "Storia millenaria",
    description:
      "Castelli, città medievali e musei d'eccellenza. 1.000 anni di storia europea da esplorare.",
  },
  {
    icon: Trees,
    title: "Natura accessibile",
    description:
      "Tatra, Masuria, Bieszczady. Montagne, laghi e parchi raggiungibili in poche ore di volo.",
  },
  {
    icon: Baby,
    title: "Per famiglie",
    description:
      "Parchi divertimento, zoo, spiagge e attività per tutte le età. La Polonia ama le famiglie.",
  },
  {
    icon: Plane,
    title: "Voli rapidi",
    description:
      "Meno di 2 ore da Milano e Roma. Ryanair e Wizz Air con decine di collegamenti quotidiani.",
  },
];

export function WhyPoland() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Perché la Polonia"
          title="La destinazione che l'Italia sta scoprendo"
          description="Un paese che offre molto di ciò che cerchi in un viaggio europeo, con un rapporto qualità-prezzo molto conveniente."
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="group h-full rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:border-gold/30 hover:shadow-premium">
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                  <reason.icon className="size-5" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
