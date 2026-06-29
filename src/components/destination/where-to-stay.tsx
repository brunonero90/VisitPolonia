import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface WhereToStayProps {
  guide: DestinationGuide;
}

export function WhereToStay({ guide }: WhereToStayProps) {
  return (
    <section className="py-16 md:py-20" aria-labelledby="stay-heading">
      <Container>
        <h2
          id="stay-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Dove dormire a {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          I quartieri migliori per ogni tipo di viaggiatore — con pro e contro
          spiegati in modo chiaro.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guide.neighborhoods.map((hood) => (
            <article
              key={hood.name}
              className="rounded-2xl border border-border bg-white p-6 shadow-premium"
            >
              <span className="text-xs font-medium tracking-widest text-gold uppercase">
                {hood.vibe}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-charcoal">
                {hood.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {hood.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
