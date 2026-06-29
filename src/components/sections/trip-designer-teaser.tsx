"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PromptChips } from "@/components/trip-designer/interest-chips";
import { homepagePromptChips } from "@/lib/data/trip-options";
import { buttonVariants } from "@/components/ui/button";
import { EASE_CINEMATIC } from "@/lib/animation";
import { cn } from "@/lib/utils";

export function TripDesignerTeaser() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    const params = new URLSearchParams();
    if (prompt.trim()) {
      params.set("prompt", prompt.trim());
    }
    router.push(`/trip-designer${params.toString() ? `?${params}` : ""}`);
  };

  const handleChip = (chip: string) => {
    setPrompt((prev) => (prev ? `${prev}. ${chip}` : chip));
  };

  return (
    <section
      id="trip-designer"
      className="relative overflow-hidden bg-charcoal py-20 md:py-28"
      aria-label="Pianifica il tuo viaggio in Polonia"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.72_0.11_75/0.12),transparent_60%)]" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Pianifica il viaggio"
          title="Crea il tuo viaggio perfetto in Polonia"
          description="Raccontaci cosa ami. VisitPolonia genera un itinerario di esempio — modalità demo."
          className="[&_h2]:text-white [&_p]:text-white/70"
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
          className="mx-auto max-w-3xl"
        >
          <div className="shadow-premium-lg overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-gold">
                <Sparkles className="size-4" />
                <span className="text-xs font-medium tracking-widest uppercase">
                  Descrivi il tuo viaggio ideale
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Es. Siamo una coppia che ama la natura e la buona cucina. Vorremmo 7 giorni tra città storiche e montagne, budget circa €1.200..."
                rows={4}
                className="w-full resize-none bg-transparent font-heading text-lg leading-relaxed text-white placeholder:text-white/40 focus:outline-none md:text-xl"
                aria-label="Descrivi il tuo viaggio"
              />

              <PromptChips
                chips={homepagePromptChips}
                onSelect={handleChip}
                className="mt-6 justify-start"
              />

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/trip-designer"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Oppure usa il planner guidato →
                </Link>
                <button
                  type="button"
                  onClick={handleGenerate}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "cta-glow h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
                  )}
                >
                  <Sparkles className="size-4" />
                  Genera itinerario
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
