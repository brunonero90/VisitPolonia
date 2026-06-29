"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollProgressProps {
  totalPanels: number;
  activeIndex: number;
  labels?: string[];
  onPanelClick?: (index: number) => void;
  className?: string;
}

/** Vertical progress dots — one per story/statistics panel */
export function ScrollProgress({
  totalPanels,
  activeIndex,
  onPanelClick,
  className,
}: ScrollProgressProps) {
  const dots = Array.from({ length: totalPanels }).map((_, i) => {
    const isActive = i === activeIndex;
    const isStatistics = i === 5;

    return (
      <button
        key={i}
        type="button"
        onClick={() => onPanelClick?.(i)}
        className="group relative flex items-center justify-center p-1"
        aria-label={
          isStatistics ? "Statistiche" : `Storia ${i < 5 ? i + 1 : i}`
        }
        aria-current={isActive ? "step" : undefined}
      >
        <motion.span
          className={cn(
            "block rounded-full bg-white/30 transition-colors group-hover:bg-white/50",
            isActive && "bg-gold"
          )}
          animate={{
            width: isActive ? 10 : 6,
            height: isActive ? 10 : 6,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </button>
    );
  });

  return (
    <>
      {/* Desktop: vertical indicator */}
      <nav
        className={cn(
          "fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex lg:right-6",
          className
        )}
        aria-label="Progresso storie"
      >
        {dots}
      </nav>

      {/* Mobile: horizontal indicator */}
      <nav
        className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 md:hidden"
        aria-label="Progresso storie"
      >
        {dots.map((dot, i) => (
          <span key={i} className="flex scale-90">
            {dot}
          </span>
        ))}
      </nav>
    </>
  );
}
