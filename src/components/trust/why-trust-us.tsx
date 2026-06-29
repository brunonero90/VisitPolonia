"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { TRUST_PILLARS, TRUST_STORY } from "@/lib/data/trust";
import { EASE_CINEMATIC } from "@/lib/animation";

export function WhyTrustUs() {
  return (
    <section
      id="chi-siamo"
      className="border-y border-border bg-white py-20 md:py-28"
      aria-labelledby="trust-heading"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">
            Fiducia
          </p>
          <h2
            id="trust-heading"
            className="mt-3 font-heading text-3xl font-semibold text-charcoal md:text-4xl lg:text-5xl"
          >
            {TRUST_STORY.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {TRUST_STORY.subheadline}
          </p>
        </div>

        <blockquote className="mx-auto mt-10 max-w-2xl border-l-2 border-gold pl-6 text-left">
          <p className="font-heading text-lg leading-relaxed text-charcoal italic md:text-xl">
            &ldquo;{TRUST_STORY.founderNote}&rdquo;
          </p>
        </blockquote>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar, i) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_CINEMATIC }}
              className="rounded-2xl border border-border bg-cream/50 p-6 transition-shadow hover:shadow-premium"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-gold/10">
                <pillar.icon className="size-5 text-gold" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-charcoal">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
