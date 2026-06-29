import { brand } from "./brand";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://visitpolonia.it";

export const siteSettings = {
  url: siteUrl,
  locale: "it_IT" as const,
  defaultLocale: "it",
  supportedLocales: ["it", "pl", "en"] as const,
  contactEmail: "info@visitpolonia.it",
  contactLocation: "Varsavia, Polonia",
  ogImage:
    "https://images.unsplash.com/photo-1636903364559-0dfc358abd94?w=1200&h=630&fit=crop&q=85&auto=format",
  name: brand.name,
  tagline: brand.tagline,
  description:
    "Guide in italiano, stime di volo e strumenti per pianificare un viaggio in Polonia. Contenuti editoriali onesti da chi conosce il paese — nessuna prenotazione diretta.",
} as const;
