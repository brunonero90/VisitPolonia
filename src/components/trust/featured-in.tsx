import { Newspaper, Rss, Tv, Video } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FEATURED_SLOTS } from "@/lib/data/trust";

const CATEGORY_ICONS = {
  newspaper: Newspaper,
  blog: Rss,
  tv: Tv,
  youtube: Video,
} as const;

export function FeaturedIn() {
  return (
    <section
      className="border-y border-border bg-cream/80 py-16 md:py-20"
      aria-labelledby="featured-heading"
    >
      <Container>
        <div className="text-center">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">
            Come visto su
          </p>
          <h2
            id="featured-heading"
            className="mt-2 font-heading text-2xl font-semibold text-charcoal md:text-3xl"
          >
            Dove parleremo di noi
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Spazio riservato a testate, blog e creator. La nostra storia sta
            iniziando — presto qui troverai le prime voci.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {FEATURED_SLOTS.map((slot) => {
            const Icon = CATEGORY_ICONS[slot.category];
            return (
              <div
                key={slot.id}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-4 py-8 text-center transition-colors hover:border-gold/40"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
                  <Icon className="size-5 text-muted-foreground/60" />
                </div>
                <p className="mt-3 text-xs font-medium text-muted-foreground">
                  {slot.label}
                </p>
                {slot.placeholder && (
                  <span className="mt-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                    Prossimamente
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
