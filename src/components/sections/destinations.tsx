"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { destinations } from "@/lib/data/destinations";
import { IMAGE_BLUR } from "@/lib/data/images";

export function Destinations() {
  return (
    <section id="destinazioni" className="bg-cream py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Destinazioni"
          title="Città che ti lasceranno senza parole"
          description="Dalle perle medievali alle metropoli moderne, ogni angolo della Polonia ha una storia da raccontare."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, i) => (
            <motion.article
              key={dest.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <Link
                href={`/destinations/${dest.slug}`}
                className="block overflow-hidden rounded-2xl bg-white shadow-premium transition-all duration-500 hover:shadow-premium-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
                      Scopri di più
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-semibold text-charcoal">
                      {dest.name}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="shrink-0 gap-1 bg-gold/10 text-gold"
                    >
                      <Plane className="size-3" />
                      {dest.flightPrice}
                    </Badge>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {dest.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-muted-foreground">
                    Stagione ideale:{" "}
                    <span className="text-charcoal">{dest.bestSeason}</span>
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
