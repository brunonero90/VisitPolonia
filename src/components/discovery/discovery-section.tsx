"use client";

import { useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { StoryPanel } from "@/components/discovery/story-panel";
import { StoryStatistics } from "@/components/discovery/story-statistics";
import { ScrollProgress } from "@/components/discovery/scroll-progress";
import { useActivePanel } from "@/hooks/use-active-panel";
import { useIsMobile } from "@/hooks/use-media-query";
import {
  discoveryStories,
  DISCOVERY_PANEL_COUNT,
} from "@/lib/data/discovery-stories";
import { cn } from "@/lib/utils";

const STORIES_BEFORE_STATS = 5;

export function DiscoverySection() {
  const isMobile = useIsMobile();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const layout = isMobile ? "horizontal" : "vertical";

  const activeIndex = useActivePanel(scrollContainerRef, DISCOVERY_PANEL_COUNT);

  const scrollToPanel = useCallback(
    (index: number) => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const el = container.children[index] as HTMLElement | undefined;
      if (!el) return;

      el.scrollIntoView({
        behavior: "smooth",
        block: isMobile ? "nearest" : "start",
        inline: isMobile ? "center" : "nearest",
      });
    },
    [isMobile]
  );

  // Build panel list: stories 1–5, statistics, stories 6–10
  const panels: React.ReactNode[] = [];
  let panelIndex = 0;

  discoveryStories.forEach((story, storyIndex) => {
    if (storyIndex === STORIES_BEFORE_STATS) {
      panels.push(
        <StoryStatistics
          key="statistics"
          isActive={activeIndex === panelIndex}
          layout={layout}
        />
      );
      panelIndex++;
    }

    panels.push(
      <StoryPanel
        key={story.id}
        story={story}
        index={storyIndex}
        isActive={activeIndex === panelIndex}
        layout={layout}
        priority={storyIndex === 0}
      />
    );
    panelIndex++;
  });

  return (
    <section
      id="scopri-polonia"
      className="relative bg-charcoal"
      aria-label="Perché tutti stanno scoprendo la Polonia"
    >
      <div className="pointer-events-none absolute top-0 z-20 w-full px-6 pt-24 sm:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center text-xs font-medium tracking-[0.25em] text-white/50 uppercase sm:text-sm"
        >
          Perché tutti stanno scoprendo la Polonia
        </motion.p>
      </div>

      <ScrollProgress
        totalPanels={DISCOVERY_PANEL_COUNT}
        activeIndex={activeIndex}
        onPanelClick={scrollToPanel}
      />

      <div
        ref={scrollContainerRef}
        className={cn(
          "discovery-scroll",
          isMobile
            ? "flex h-dvh snap-x snap-mandatory overflow-x-auto overflow-y-hidden"
            : "snap-y snap-proximity"
        )}
      >
        {panels}
      </div>
    </section>
  );
}
