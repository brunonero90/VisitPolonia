"use client";

import type { ReactNode } from "react";
import { getCurrentSeason } from "@/lib/seasonal";

interface SeasonalHomepageProps {
  children: ReactNode;
}

/** Applies subtle seasonal theming to the homepage via data attribute + CSS */
export function SeasonalHomepage({ children }: SeasonalHomepageProps) {
  const seasonId = getCurrentSeason().id;

  return (
    <div
      data-season={seasonId}
      className="seasonal-homepage relative"
    >
      <div
        className="seasonal-accent pointer-events-none fixed inset-0 z-0"
        aria-hidden
      />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
