"use client";

import { useRef, type RefObject } from "react";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

interface ParallaxValues {
  scale: MotionValue<number>;
  y: MotionValue<string>;
}

type ParallaxAxis = "vertical" | "horizontal";

/**
 * Scroll-linked parallax transforms for cinematic background media.
 * Slow zoom + vertical drift as the panel enters and exits the viewport.
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  axis: ParallaxAxis = "vertical"
): ParallaxValues {
  const { scrollYProgress, scrollXProgress } = useScroll({
    target: ref,
    axis: axis === "horizontal" ? "x" : "y",
    offset: ["start end", "end start"],
  });

  const progress = axis === "horizontal" ? scrollXProgress : scrollYProgress;

  const scale = useTransform(progress, [0, 0.5, 1], [1.05, 1.1, 1.15]);
  const y = useTransform(
    progress,
    [0, 1],
    axis === "horizontal" ? ["0%", "0%"] : ["-4%", "4%"]
  );

  return { scale, y };
}
