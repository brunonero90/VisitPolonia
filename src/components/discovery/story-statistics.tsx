"use client";

import { discoveryStatistics } from "@/lib/data/discovery-stories";
import { AnimatedCounter } from "@/components/discovery/animated-counter";
import { FadeUpInView } from "@/components/discovery/animated-text-in-view";
import { cn } from "@/lib/utils";

interface StoryStatisticsProps {
  isActive: boolean;
  layout?: "vertical" | "horizontal";
}

export function StoryStatistics({
  isActive,
  layout = "vertical",
}: StoryStatisticsProps) {
  return (
    <section
      data-story-index="statistics"
      className={cn(
        "relative flex h-dvh min-h-dvh w-full shrink-0 items-center justify-center overflow-hidden bg-charcoal",
        layout === "horizontal" && "min-w-full snap-center",
        layout === "vertical" && "snap-start snap-always"
      )}
      aria-label="Statistiche sulla Polonia"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal to-charcoal/90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.11_75/0.08),transparent_70%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
        <FadeUpInView active={isActive} className="mb-12 text-center md:mb-16">
          <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase sm:text-sm">
            In numeri
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
            Un paese che sorprende
          </h2>
        </FadeUpInView>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-12">
          {discoveryStatistics.map((stat, i) => (
            <AnimatedCounter
              key={stat.id}
              stat={stat}
              duration={1.8 + i * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
