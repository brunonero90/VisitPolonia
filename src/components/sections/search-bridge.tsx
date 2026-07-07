"use client";

import { motion } from "framer-motion";
import { SearchWidget } from "@/components/sections/search";
import { Container } from "@/components/ui/container";
import { EASE_CINEMATIC } from "@/lib/animation";

/**
 * Transitions from cinematic discovery into the search experience.
 * Placed after Story 10 so booking feels like the natural next step.
 */
export function SearchBridge() {
  return (
    <section
      id="cerca"
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-labelledby="search-bridge-title"
      aria-describedby="search-bridge-description"
    >
      {/* Soft gradient bridge from dark stories */}
      <div className="pointer-events-none absolute inset-x-0 -top-32 h-32 bg-gradient-to-b from-charcoal to-cream" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-medium tracking-widest text-gold uppercase">
            Il prossimo passo
          </p>
          <h2
            id="search-bridge-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-tight text-charcoal md:text-4xl lg:text-5xl"
          >
            Organizza il tuo viaggio
          </h2>
          <p
            id="search-bridge-description"
            className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Hai visto cosa ti aspetta. Confronta stime di volo e inizia a
            pianificare il viaggio — senza prenotazioni integrate sul sito.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_CINEMATIC }}
          className="mx-auto mt-12 max-w-5xl"
        >
          <SearchWidget />
        </motion.div>
      </Container>
    </section>
  );
}
