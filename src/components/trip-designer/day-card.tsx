"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { ItineraryDay } from "@/lib/data/mock-itinerary";
import { EASE_CINEMATIC } from "@/lib/animation";
import { IMAGE_BLUR } from "@/lib/data/images";
import { cn } from "@/lib/utils";

interface DayCardProps {
  day: ItineraryDay;
  index: number;
  className?: string;
}

export function DayCard({ day, index, className }: DayCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE_CINEMATIC }}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-premium",
        className
      )}
    >
      <div className="grid md:grid-cols-5">
        <div className="relative aspect-[16/10] md:col-span-2 md:aspect-auto md:min-h-[200px]">
          <Image
            src={day.image}
            alt={`${day.city} — ${day.title}`}
            fill
            placeholder="blur"
            blurDataURL={IMAGE_BLUR}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
          <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-charcoal/80 font-heading text-sm font-semibold text-white backdrop-blur-sm">
            {day.day}
          </div>
        </div>

        <div className="flex flex-col justify-center p-5 md:col-span-3 md:p-6">
          <div className="flex items-center gap-1.5 text-xs font-medium text-gold">
            <MapPin className="size-3.5" />
            {day.city}
          </div>
          <h4 className="mt-2 font-heading text-xl font-semibold text-charcoal">
            Giorno {day.day}: {day.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {day.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {day.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full bg-muted px-3 py-1 text-xs text-charcoal"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
