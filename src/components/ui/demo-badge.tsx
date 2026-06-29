import { cn } from "@/lib/utils";

interface DemoBadgeProps {
  className?: string;
}

export function DemoBadge({ className }: DemoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-amber-800 uppercase",
        className
      )}
    >
      Modalità demo
    </span>
  );
}
