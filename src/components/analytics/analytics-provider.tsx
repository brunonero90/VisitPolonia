"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  setAnalyticsProvider,
  trackPageView,
} from "@/lib/analytics";
import {
  createGa4Provider,
  loadGa4Script,
} from "@/lib/analytics/ga4-provider";
import { shouldTrackPageView } from "@/lib/analytics/page-view";

const CONSENT_KEY = "vp-cookie-consent";
const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(CONSENT_KEY) === "all";
}

function initAnalytics(): boolean {
  if (!MEASUREMENT_ID || !hasAnalyticsConsent()) return false;
  loadGa4Script(MEASUREMENT_ID);
  setAnalyticsProvider(createGa4Provider(MEASUREMENT_ID));
  return true;
}

export function AnalyticsProvider() {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  const trackCurrentPage = useCallback(() => {
    if (!initAnalytics()) return;
    if (!shouldTrackPageView(lastTrackedPathRef.current, pathname)) return;

    trackPageView(pathname);
    lastTrackedPathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    trackCurrentPage();

    window.addEventListener("vp-cookie-consent", trackCurrentPage);
    return () => window.removeEventListener("vp-cookie-consent", trackCurrentPage);
  }, [trackCurrentPage]);

  return null;
}
