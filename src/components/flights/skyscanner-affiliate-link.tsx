"use client";

import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AFFILIATE_DISCLAIMER } from "@/config/affiliates";
import { buildSkyscannerDeepLink } from "@/lib/affiliates/skyscanner";
import { trackAffiliateClick } from "@/lib/analytics";
import type { FlightRoute } from "@/lib/data/flight-routes";
import { cn } from "@/lib/utils";

interface SkyscannerAffiliateLinkProps {
  route: FlightRoute;
  page: string;
  className?: string;
  showDisclaimer?: boolean;
  variant?: "default" | "outline" | "gold";
}

export function SkyscannerAffiliateLink({
  route,
  page,
  className,
  showDisclaimer = true,
  variant = "default",
}: SkyscannerAffiliateLinkProps) {
  const href = buildSkyscannerDeepLink(route);

  const variantClass =
    variant === "gold"
      ? "bg-gold text-charcoal hover:bg-gold/90"
      : variant === "outline"
        ? "border-charcoal/15 bg-transparent text-charcoal hover:border-gold/50 hover:bg-gold/5"
        : "bg-charcoal text-white hover:bg-charcoal/90";

  return (
    <div className={cn("space-y-2", className)}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={() => trackAffiliateClick("skyscanner", route.id, page)}
        className={cn(
          buttonVariants({ size: "lg" }),
          "inline-flex w-full items-center justify-center gap-2 rounded-full",
          variantClass
        )}
      >
        <ExternalLink className="size-4" />
        Confronta prezzi su Skyscanner
      </a>
      {showDisclaimer && (
        <p className="text-center text-xs text-muted-foreground">
          {AFFILIATE_DISCLAIMER}
        </p>
      )}
    </div>
  );
}
