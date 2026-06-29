"use client";

import { Search, CalendarCheck, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeIn } from "@/components/ui/fade-in";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Esplora",
    description:
      "Sfoglia destinazioni, guide in italiano e stime di volo dalle principali città italiane.",
  },
  {
    icon: CalendarCheck,
    step: "02",
    title: "Pianifica",
    description:
      "Usa il pianificatore per un itinerario di esempio su misura. Stime di budget e hotel — non prenotazioni live.",
  },
  {
    icon: Heart,
    step: "03",
    title: "Parti",
    description:
      "Prenota voli e alloggi con i fornitori ufficiali, usando le nostre guide come riferimento.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Come funziona"
          title="Il tuo viaggio in 3 semplici passi"
          description="Informazione editoriale e strumenti di pianificazione — senza promesse di booking integrato."
        />

        <div className="relative">
          <div
            className="absolute top-16 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent md:block"
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.15}>
                <div className="relative text-center">
                  <div className="relative mx-auto mb-6 flex size-16 items-center justify-center">
                    <div className="absolute inset-0 rounded-2xl bg-gold/10" />
                    <div className="relative flex size-14 items-center justify-center rounded-xl bg-white shadow-premium">
                      <step.icon className="size-6 text-gold" />
                    </div>
                    <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-charcoal text-xs font-bold text-white">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
