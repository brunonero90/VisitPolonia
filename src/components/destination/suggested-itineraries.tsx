import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface SuggestedItinerariesProps {
  guide: DestinationGuide;
}

export function SuggestedItineraries({ guide }: SuggestedItinerariesProps) {
  return (
    <section className="py-16 md:py-20" aria-labelledby="itineraries-heading">
      <Container>
        <h2
          id="itineraries-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Itinerari consigliati
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Tre modi per scoprire {guide.cityName}, dal weekend express al
          soggiorno più completo.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {guide.itineraries.map((itinerary) => (
            <article
              key={itinerary.label}
              className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-premium"
            >
              <p className="text-sm font-medium tracking-widest text-gold uppercase">
                {itinerary.label}
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-charcoal">
                {itinerary.title}
              </h3>
              <ol className="mt-5 flex-1 space-y-3">
                {itinerary.steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/10 text-xs font-semibold text-gold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
