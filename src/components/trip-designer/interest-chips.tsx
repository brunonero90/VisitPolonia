"use client";

import { cn } from "@/lib/utils";

interface InterestChipsProps {
  options: { id: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}

export function InterestChips({
  options,
  selected,
  onChange,
  className,
}: InterestChipsProps) {
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((opt) => {
        const isSelected = selected.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => toggle(opt.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2",
              isSelected
                ? "border-gold bg-gold/10 text-charcoal shadow-sm"
                : "border-border bg-white text-muted-foreground hover:border-gold/40 hover:text-charcoal"
            )}
            aria-pressed={isSelected}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

interface PromptChipsProps {
  chips: string[];
  onSelect: (chip: string) => void;
  className?: string;
}

/** Clickable example prompts for homepage teaser */
export function PromptChips({ chips, onSelect, className }: PromptChipsProps) {
  return (
    <div className={cn("flex flex-wrap justify-center gap-2", className)}>
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          onClick={() => onSelect(chip)}
          className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-sm transition-all hover:border-gold/50 hover:bg-gold/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
