"use client";

import { useEffect, useState, type RefObject } from "react";

interface MouseDepth {
  x: number;
  y: number;
}

/**
 * Subtle depth offset from cursor position (-1 to 1 range).
 * Used for premium parallax on foreground content.
 */
export function useMouseDepth(
  containerRef: RefObject<HTMLElement | null>,
  enabled = true
): MouseDepth {
  const [depth, setDepth] = useState<MouseDepth>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setDepth({ x: x * 0.5, y: y * 0.5 });
    };

    const handleLeave = () => setDepth({ x: 0, y: 0 });

    container.addEventListener("mousemove", handleMove, { passive: true });
    container.addEventListener("mouseleave", handleLeave);
    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, [containerRef, enabled]);

  return depth;
}
