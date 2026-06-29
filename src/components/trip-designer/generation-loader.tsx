"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { generationMessages } from "@/lib/data/trip-options";
import { EASE_CINEMATIC } from "@/lib/animation";

interface GenerationLoaderProps {
  onComplete: () => void;
  durationMs?: number;
}

export function GenerationLoader({
  onComplete,
  durationMs = 3000,
}: GenerationLoaderProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) =>
        prev < generationMessages.length - 1 ? prev + 1 : prev
      );
    }, durationMs / generationMessages.length);

    const completeTimer = setTimeout(onComplete, durationMs);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete, durationMs]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20"
    >
      <div className="relative mb-10">
        <motion.div
          className="flex size-20 items-center justify-center rounded-2xl bg-gold/10"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="size-8 text-gold" />
        </motion.div>
        <motion.div
          className="absolute inset-0 rounded-2xl border border-gold/20"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EASE_CINEMATIC }}
          className="font-heading text-xl font-medium text-charcoal md:text-2xl"
        >
          {generationMessages[messageIndex]}
        </motion.p>
      </AnimatePresence>

      <div className="mt-8 flex gap-1.5">
        {generationMessages.map((_, i) => (
          <motion.span
            key={i}
            className="h-1 rounded-full bg-gold"
            initial={{ width: 8, opacity: 0.3 }}
            animate={{
              width: i <= messageIndex ? 32 : 8,
              opacity: i <= messageIndex ? 1 : 0.3,
            }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
