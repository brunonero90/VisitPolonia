"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { foodItems } from "@/lib/data/food";
import { getImageAlt } from "@/lib/data/images";
import { IMAGE_BLUR } from "@/lib/data/images";

export function Food() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Gastronomia"
          title="Sapori che conquistano"
          description="La cucina polacca è un tesoro nascosto. Ricca, confortante e sorprendentemente raffinata."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {foodItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={getImageAlt(item.imageKey)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 20vw"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-xs leading-relaxed text-white/80 transition-all duration-500 group-hover:max-h-20">
                    {item.description}
                  </p>
                </div>

                <div className="absolute inset-0 border-2 border-transparent transition-colors duration-500 group-hover:border-gold/40 rounded-2xl" />
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
