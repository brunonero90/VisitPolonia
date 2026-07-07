"use client";

import { motion } from "framer-motion";
import { EASE_CINEMATIC } from "@/lib/animation";
import { cn } from "@/lib/utils";

interface TripStepProps {
  step: number;
  totalSteps: number;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function TripStep({
  step,
  totalSteps,
  title,
  description,
  children,
  className,
}: TripStepProps) {
  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
      className={cn("space-y-6", className)}
    >
      <div>
        <p className="text-xs font-medium tracking-widest text-gold uppercase">
          Passo {step} di {totalSteps}
        </p>
        <h3 className="mt-2 font-heading text-2xl font-semibold text-charcoal md:text-3xl">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            {description}
          </p>
        )}
      </div>
      {children}
    </motion.div>
  );
}

interface OptionCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  description?: string;
}

export function OptionCard({
  label,
  selected,
  onClick,
  description,
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2",
        selected
          ? "border-gold bg-gold/5 shadow-premium"
          : "border-border bg-white hover:border-gold/30 hover:shadow-sm"
      )}
      aria-pressed={selected}
    >
      <span className="font-medium text-charcoal">{label}</span>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
    </button>
  );
}
