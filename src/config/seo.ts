import type { Metadata } from "next";
import { siteSettings } from "./site";

/** @deprecated Use siteSettings from @/config/site — kept for backward compatibility */
export const siteConfig = {
  name: siteSettings.name,
  tagline: siteSettings.tagline,
  description: siteSettings.description,
  url: siteSettings.url,
  locale: siteSettings.locale,
  ogImage: siteSettings.ogImage,
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Polonia",
    "viaggio Polonia",
    "voli Polonia",
    "Kraków",
    "Varsavia",
    "Gdańsk",
    "turismo Polonia",
    "vacanze Polonia",
    "italiani in Polonia",
  ],
  authors: [{ name: "VisitPolonia" }],
  creator: "VisitPolonia",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "VisitPolonia — Scopri la Polonia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    sameAs: [
      "https://instagram.com/visitpolonia",
      "https://facebook.com/visitpolonia",
    ],
    areaServed: {
      "@type": "Country",
      name: "Poland",
    },
    availableLanguage: ["Italian", "Polish", "English"],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "it-IT",
  };
}
