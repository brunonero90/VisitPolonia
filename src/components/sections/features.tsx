"use client";



import {

  BookOpen,

  Sparkles,

  Sun,

  PlaneTakeoff,

  Languages,

  MapPin,

} from "lucide-react";

import { Container } from "@/components/ui/container";

import { SectionHeader } from "@/components/ui/section-header";

import {

  StaggerContainer,

  StaggerItem,

} from "@/components/ui/fade-in";



const features = [

  {

    icon: BookOpen,

    title: "Guide in italiano",

    description:

      "Destinazioni, attrazioni e consigli pratici scritti per viaggiatori italiani.",

  },

  {

    icon: Sparkles,

    title: "Pianificatore viaggio",

    description:

      "Genera un itinerario di esempio in base a gusti e budget. Modalità demo — nessuna AI live.",

  },

  {

    icon: Sun,

    title: "Periodo ideale",

    description:

      "Suggerimenti stagionali per ogni destinazione, con dati meteo e affollamento indicativi.",

  },

  {

    icon: PlaneTakeoff,

    title: "Analisi voli",

    description:

      "Rotte e prezzi stimati dalle principali città italiane. Non sostituisce la ricerca su compagnie aeree.",

  },

  {

    icon: Languages,

    title: "Contenuti in italiano",

    description:

      "Tutto il sito è pensato per chi parte dall'Italia: aeroporti, budget e riferimenti familiari.",

  },

  {

    icon: MapPin,

    title: "Consigli editoriali",

    description:

      "Raccomandazioni curate dal team, con fonti verificabili. Non siamo un'agenzia di viaggio.",

  },

];



export function Features() {

  return (

    <section className="py-20 md:py-28">

      <Container>

        <SectionHeader

          eyebrow="Funzionalità"

          title="Strumenti disponibili oggi"

          description="Cosa puoi usare adesso su VisitPolonia — senza funzioni promesse ma non ancora attive."

        />



        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (

            <StaggerItem key={feature.title}>

              <div className="group flex gap-4 rounded-2xl border border-border p-5 transition-all duration-300 hover:border-gold/30 hover:shadow-premium">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-charcoal text-gold transition-colors group-hover:bg-gold group-hover:text-white">

                  <feature.icon className="size-5" />

                </div>

                <div>

                  <h3 className="font-medium text-charcoal">{feature.title}</h3>

                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">

                    {feature.description}

                  </p>

                </div>

              </div>

            </StaggerItem>

          ))}

        </StaggerContainer>

      </Container>

    </section>

  );

}

