import Image from "next/image";
import { Star } from "lucide-react";
import type { HotelSuggestion } from "@/lib/data/mock-itinerary";
import { IMAGE_BLUR } from "@/lib/data/images";
import { cn } from "@/lib/utils";

interface HotelCardProps {
  hotel: HotelSuggestion;
  className?: string;
}

export function HotelCard({ hotel, className }: HotelCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border bg-white shadow-premium transition-shadow hover:shadow-premium-lg",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={hotel.image}
          alt={`${hotel.name}, ${hotel.city}`}
          fill
          placeholder="blur"
          blurDataURL={IMAGE_BLUR}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-heading text-lg font-semibold text-charcoal">
              {hotel.name}
            </h4>
            <p className="text-sm text-muted-foreground">{hotel.city}</p>
          </div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-gold text-gold" />
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {hotel.description}
        </p>
        <p className="mt-3 text-sm font-medium text-gold">
          {hotel.pricePerNight} / notte
        </p>
      </div>
    </article>
  );
}
