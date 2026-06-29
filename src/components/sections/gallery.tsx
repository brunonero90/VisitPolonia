"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { galleryImages } from "@/lib/data/gallery";
import { IMAGE_BLUR } from "@/lib/data/images";

export function Gallery() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Galleria"
          title="La Polonia in immagini"
          description="Scatti che catturano l'anima di un paese straordinario."
          className="[&_h2]:text-white [&_p]:text-white/70"
        />

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: (i % 4) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group mb-4 break-inside-avoid"
            >
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.aspect === "wide" ? 800 : 400}
                  height={
                    img.aspect === "tall" ? 600 : img.aspect === "wide" ? 300 : 400
                  }
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/30" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full p-3 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-xs font-medium text-white">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
