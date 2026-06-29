import { siteSettings } from "@/config/site";

export const legalMeta = {
  lastUpdated: "25 giugno 2026",
  contactEmail: siteSettings.contactEmail,
  siteName: siteSettings.name,
  siteUrl: siteSettings.url,
} as const;
