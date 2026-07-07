"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import {
  AnimatedTextInView,
  FadeUpInView,
} from "@/components/discovery/animated-text-in-view";
import { useParallax } from "@/hooks/use-parallax";
import { useMouseDepth } from "@/hooks/use-mouse-depth";
import { IMAGE_BLUR } from "@/lib/data/images";
import type { DiscoveryStory } from "@/lib/data/discovery-stories";
import {
  getDiscoveryStoryCtaLabel,
  getDiscoveryStoryDescriptionId,
  getDiscoveryStoryHeadingId,
} from "@/lib/search-discovery";
import { cn } from "@/lib/utils";

interface StoryPanelProps {
  story: DiscoveryStory;
  index: number;
  isActive: boolean;
  layout?: "vertical" | "horizontal";
  priority?: boolean;
}

export function StoryPanel({
  story,
  index,
  isActive,
  layout = "vertical",
  priority = false,
}: StoryPanelProps) {
  const containerRef = useRef<HTMLElement>(null);
  const parallax = useParallax(
    containerRef,
    layout === "horizontal" ? "horizontal" : "vertical"
  );
  const mouseDepth = useMouseDepth(containerRef, layout === "vertical");
  const headingId = getDiscoveryStoryHeadingId(index);
  const descriptionId = getDiscoveryStoryDescriptionId(index);

  return (
    <section
      ref={containerRef}
      data-story-index={index}
      className={cn(
        "relative h-dvh min-h-dvh w-full shrink-0 overflow-hidden",
        layout === "horizontal" && "min-w-full snap-center",
        layout === "vertical" && "snap-start snap-always"
      )}
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          scale: parallax.scale,
          y: parallax.y,
        }}
      >
        <Image
          src={story.image}
          alt={story.alt}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR}
          className="object-cover"
          sizes="100vw"
          loading={priority ? "eager" : "lazy"}
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-charcoal/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 to-transparent" />

      {/* Content with mouse depth */}
      <motion.div
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16 lg:pb-28"
        style={{
          x: mouseDepth.x * 8,
          y: mouseDepth.y * 4,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        <div className="mx-auto w-full max-w-4xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-gold uppercase sm:text-sm">
            {String(index + 1).padStart(2, "0")} / 10
          </p>

          <h2
            id={headingId}
            className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            <AnimatedTextInView
              text={story.headline}
              active={isActive}
              delay={0.1}
            />
          </h2>

          <FadeUpInView active={isActive} delay={0.5} className="mt-5 max-w-xl">
            <p
              id={descriptionId}
              className="text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {story.body}
            </p>
          </FadeUpInView>

          {story.cta && (
            <FadeUpInView active={isActive} delay={0.7} className="mt-8">
              <Link
                href={story.cta.href}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "cta-glow h-12 rounded-full px-8",
                  story.isFinale
                    ? "bg-gold text-charcoal hover:bg-gold/90"
                    : "border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                )}
                aria-label={getDiscoveryStoryCtaLabel(
                  story.cta.label,
                  story.headline
                )}
              >
                {story.cta.label}
              </Link>
            </FadeUpInView>
          )}
        </div>
      </motion.div>
    </section>
  );
}
