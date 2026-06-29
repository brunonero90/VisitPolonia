"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/use-in-view";
import { EASE_CINEMATIC } from "@/lib/animation";
import type { SiteStat } from "@/lib/data/site-metrics";
import { cn } from "@/lib/utils";

interface MetricCounterProps {
  stat: SiteStat;
  duration?: number;
  variant?: "dark" | "light";
}

function formatValue(value: number, stat: SiteStat): string {
  if (stat.formatThousands && value >= 1000) {
    return value.toLocaleString("it-IT");
  }
  return String(value);
}

export function MetricCounter({
  stat,
  duration = 2,
  variant = "dark",
}: MetricCounterProps) {
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.4,
    triggerOnce: true,
  });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const target = stat.value;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, stat.value, duration]);

  const isDark = variant === "dark";

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
    >
      <p
        className={cn(
          "font-heading text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl",
          isDark ? "text-white" : "text-charcoal"
        )}
      >
        {stat.prefix}
        {formatValue(displayValue, stat)}
        {stat.suffix}
      </p>
      <p
        className={cn(
          "mt-2 text-xs tracking-wide uppercase md:text-sm",
          isDark ? "text-white/60" : "text-muted-foreground"
        )}
      >
        {stat.label}
      </p>
    </motion.div>
  );
}
