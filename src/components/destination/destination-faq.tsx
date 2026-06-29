"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { cn } from "@/lib/utils";

interface DestinationFaqProps {
  guide: DestinationGuide;
}

export function DestinationFaq({ guide }: DestinationFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-20" aria-labelledby="faq-heading">
      <Container>
        <h2
          id="faq-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Domande frequenti su {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Risposte utili per chi organizza il primo viaggio dalla penisola.
        </p>

        <div className="mt-10 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-white shadow-premium">
          {guide.faq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-charcoal">{item.question}</span>
                  <ChevronDown
                    className={cn(
                      "mt-0.5 size-5 shrink-0 text-gold transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
