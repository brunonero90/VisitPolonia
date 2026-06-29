import { Container } from "@/components/ui/container";
import { SITE_STATS } from "@/lib/data/site-metrics";
import { MetricCounter } from "@/components/trust/metric-counter";

export function StatsCounters() {
  return (
    <section
      className="relative overflow-hidden bg-charcoal py-16 md:py-20"
      aria-label="Numeri VisitPolonia"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.11_75/0.08),transparent_70%)]" />
      <Container className="relative z-10">
        <p className="text-center text-sm font-medium tracking-widest text-gold uppercase">
          VisitPolonia in numeri
        </p>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-white/60">
          Cifre verificabili sul contenuto pubblicato oggi sul sito.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-4">
          {SITE_STATS.map((stat) => (
            <MetricCounter key={stat.id} stat={stat} variant="dark" />
          ))}
        </div>
      </Container>
    </section>
  );
}
