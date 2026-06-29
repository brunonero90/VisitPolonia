"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks which discovery panel is most visible during scroll/swipe.
 * Uses the scroll container as root on mobile (horizontal), viewport on desktop.
 */
export function useActivePanel(
  containerRef: RefObject<HTMLElement | null>,
  panelCount: number
): number {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.children) as HTMLElement[];
    if (!elements.length) return;

    const isHorizontal = getComputedStyle(container).overflowX === "auto" ||
      getComputedStyle(container).overflowX === "scroll";

    const ratios = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = elements.indexOf(entry.target as HTMLElement);
          if (index >= 0) {
            ratios.set(index, entry.intersectionRatio);
          }
        });

        let bestIndex = 0;
        let bestRatio = 0;
        ratios.forEach((ratio, index) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIndex = index;
          }
        });

        if (bestRatio > 0.15) {
          setActiveIndex(bestIndex);
        }
      },
      {
        root: isHorizontal ? container : null,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef, panelCount]);

  return activeIndex;
}
