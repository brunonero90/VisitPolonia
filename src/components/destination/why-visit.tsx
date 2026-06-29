import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface WhyVisitProps {
  guide: DestinationGuide;
}

export function WhyVisit({ guide }: WhyVisitProps) {
  return (
    <section className="py-16 md:py-20" aria-labelledby="why-visit-heading">
      <Container>
        <h2
          id="why-visit-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Perché visitare {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Cinque motivi che convincono anche chi la Polonia non l&apos;ha mai
          messa in cima alla lista.
        </p>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {guide.whyVisit.map((reason, i) => (
            <li
              key={reason.title}
              className="group rounded-2xl border border-border bg-white p-6 shadow-premium transition-shadow hover:shadow-premium-lg"
            >
              <span className="font-heading text-3xl font-semibold text-gold/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-charcoal">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
