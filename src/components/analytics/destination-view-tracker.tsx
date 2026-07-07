"use client";

import { useEffect } from "react";
import { trackDestination } from "@/lib/analytics";

interface DestinationViewTrackerProps {
  slug: string;
}

export function DestinationViewTracker({ slug }: DestinationViewTrackerProps) {
  useEffect(() => {
    trackDestination(slug);
  }, [slug]);

  return null;
}
