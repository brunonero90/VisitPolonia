"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  setAnalyticsProvider,
  trackPageView,
} from "@/lib/analytics";
import {
  createGa4Provider,
  loadGa4Script,
} from "@/lib/analytics/ga4-provider";

const CONSENT_KEY = "vp-cookie-consent";
const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(CONSENT_KEY) === "all";
}

function initAnalytics(): void {
  if (!MEASUREMENT_ID || !hasAnalyticsConsent()) return;
  loadGa4Script(MEASUREMENT_ID);
  setAnalyticsProvider(createGa4Provider(MEASUREMENT_ID));
}

export function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    initAnalytics();

    const onConsent = () => initAnalytics();
    window.addEventListener("vp-cookie-consent", onConsent);
    return () => window.removeEventListener("vp-cookie-consent", onConsent);
  }, []);

  useEffect(() => {
    if (!MEASUREMENT_ID || !hasAnalyticsConsent()) return;
    trackPageView(pathname);
  }, [pathname]);

  return null;
}
