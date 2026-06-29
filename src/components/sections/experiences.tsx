"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/lib/data/experiences";
import { getImageAlt, IMAGE_BLUR } from "@/lib/data/images";

export function Experiences() {
  return (
    <section id="esperienze" className="bg-charcoal py-20 text-white md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Esperienze"
          title="Momenti che non dimenticherai"
          description="Dai mercatini di Natale alle terme montane, ogni esperienza è un ricordo per tutta la vita."
          className="[&_h2]:text-white [&_p]:text-white/70 [&_.text-gold]:text-gold"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 3 ? "sm:row-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  i === 0 || i === 3 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={exp.image}
                  alt={getImageAlt(exp.imageKey)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                <div className="absolute inset-0 bg-charcoal/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge className="mb-2 bg-white/15 text-white backdrop-blur-sm">
                    {exp.category}
                  </Badge>
                  <h3 className="font-heading text-lg font-semibold">
                    {exp.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
