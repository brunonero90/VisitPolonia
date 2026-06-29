import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBadgeProps {
  variant?: "hero" | "inline";
  className?: string;
}

export function TrustBadge({ variant = "hero", className }: TrustBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-x-3 gap-y-2",
        variant === "hero" &&
          "rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md",
        variant === "inline" &&
          "rounded-2xl border border-border bg-white px-4 py-3 shadow-premium",
        className
      )}
    >
      <div
        className={cn(
          "flex size-8 items-center justify-center rounded-full",
          variant === "hero" ? "bg-white/15" : "bg-gold/10"
        )}
      >
        <Shield
          className={cn(
            "size-4",
            variant === "hero" ? "text-gold" : "text-gold"
          )}
          aria-hidden
        />
      </div>
      <p
        className={cn(
          "text-xs sm:text-sm leading-snug",
          variant === "hero" ? "text-white/90" : "text-muted-foreground"
        )}
      >
        <span
          className={cn(
            "font-medium",
            variant === "hero" ? "text-white" : "text-charcoal"
          )}
        >
          Guida editoriale indipendente
        </span>
        {" · "}
        Contenuti e stime verificati dal team — nessuna prenotazione diretta
      </p>
    </div>
  );
}
