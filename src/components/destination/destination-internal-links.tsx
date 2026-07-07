import Link from "next/link";
import { ArrowRight, Sparkles, Plane } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { experiences } from "@/lib/data/experiences";
import { destinations } from "@/lib/data/destinations";
import {
  buildTripDesignerUrlFromGuide,
  type DestinationGuide,
} from "@/lib/data/destination-guides";
import {
  getDestinationFlightsLabel,
  getDestinationRelatedDestinationLabel,
  getDestinationRelatedExperienceLabel,
  getDestinationTripDesignerLabel,
} from "@/lib/destination-wayfinding";
import { cn } from "@/lib/utils";

interface DestinationInternalLinksProps {
  guide: DestinationGuide;
}

export function DestinationInternalLinks({ guide }: DestinationInternalLinksProps) {
  const relatedDests = destinations.filter((d) =>
    guide.relatedDestinations.includes(d.slug)
  );
  const relatedExps = experiences.filter((e) =>
    guide.relatedExperiences.includes(e.id)
  );

  return (
    <section
      className="border-t border-border bg-cream py-16 md:py-20"
      aria-labelledby="destination-continuation-heading"
    >
      <Container>
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-8 md:p-10">
          <h2
            id="destination-continuation-heading"
            className="font-heading text-2xl font-semibold text-charcoal md:text-3xl"
          >
            Pianifica il tuo viaggio a {guide.cityName}
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Voli, itinerario su misura ed esperienze correlate — tutto in un
            clic.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={buildTripDesignerUrlFromGuide(guide)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-gold text-charcoal hover:bg-gold/90"
              )}
              aria-label={getDestinationTripDesignerLabel(guide.cityName)}
            >
              <Sparkles className="size-4" aria-hidden />
              Pianifica il viaggio
            </Link>
            <Link
              href="/flights"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-charcoal/20 hover:border-gold/50"
              )}
              aria-label={getDestinationFlightsLabel(guide.cityName)}
            >
              <Plane className="size-4" aria-hidden />
              Confronta voli
            </Link>
          </div>
        </div>

        {relatedExps.length > 0 && (
          <div className="mt-12">
            <h3 className="font-heading text-xl font-semibold text-charcoal">
              Esperienze correlate
            </h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {relatedExps.map((exp) => (
                <li key={exp.id}>
                  <Link
                    href="/#esperienze"
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm text-charcoal shadow-sm transition-colors hover:border-gold/50"
                    aria-label={getDestinationRelatedExperienceLabel(
                      guide.cityName,
                      exp.title
                    )}
                  >
                    {exp.title}
                    <ArrowRight className="size-3 text-gold" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedDests.length > 0 && (
          <div className="mt-10">
            <h3 className="font-heading text-xl font-semibold text-charcoal">
              Altre destinazioni in Polonia
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {relatedDests.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-charcoal shadow-sm transition-all hover:border-gold/50 hover:shadow-premium"
                    aria-label={getDestinationRelatedDestinationLabel(
                      guide.cityName,
                      dest.name
                    )}
                  >
                    {dest.name}
                    <ArrowRight
                      className="size-4 text-gold transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
