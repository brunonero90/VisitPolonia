"use client";

import { motion } from "framer-motion";
import { EASE_CINEMATIC, wordRevealVariants } from "@/lib/animation";
import { cn } from "@/lib/utils";

interface AnimatedTextInViewProps {
  text: string;
  className?: string;
  delay?: number;
  active?: boolean;
}

/** Word-by-word reveal triggered when panel becomes active */
export function AnimatedTextInView({
  text,
  className,
  delay = 0,
  active = false,
}: AnimatedTextInViewProps) {
  const words = text.split(" ");

  return (
    <motion.span
      className={cn(className)}
      initial="hidden"
      animate={active ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06, delayChildren: delay },
        },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block mr-[0.25em]"
          variants={wordRevealVariants}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

interface FadeUpInViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  active?: boolean;
}

export function FadeUpInView({
  children,
  className,
  delay = 0,
  active = false,
}: FadeUpInViewProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.div>
  );
}
