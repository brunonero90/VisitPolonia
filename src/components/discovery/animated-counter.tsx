"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";
import { EASE_CINEMATIC } from "@/lib/animation";
import type { DiscoveryStatistic } from "@/lib/data/discovery-stories";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  stat: DiscoveryStatistic;
  duration?: number;
  className?: string;
}

function formatValue(value: number, stat: DiscoveryStatistic): string {
  if (stat.formatThousands && value >= 1000) {
    return value.toLocaleString("it-IT");
  }
  return String(value);
}

/** Counts up when scrolled into view */
export function AnimatedCounter({
  stat,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.5,
    triggerOnce: true,
  });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const start = performance.now();
    const target = stat.value;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [inView, stat.value, duration]);

  return (
    <motion.div
      ref={ref}
      className={cn("text-center", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
    >
      <p className="font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
        {stat.prefix}
        {formatValue(displayValue, stat)}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm tracking-wide text-white/60 uppercase">
        {stat.label}
      </p>
    </motion.div>
  );
}
