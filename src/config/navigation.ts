export interface NavLink {
  href: string;
  label: string;
}

export const mainNavigation: NavLink[] = [
  { href: "#destinazioni", label: "Destinazioni" },
  { href: "/trip-designer", label: "Pianifica il viaggio" },
  { href: "/flights", label: "Voli" },
  { href: "#destinazioni", label: "Guide" },
  { href: "#esperienze", label: "Esperienze" },
  { href: "/blog", label: "Blog" },
  { href: "/chi-siamo", label: "Chi siamo" },
];

export const footerNavigation = {
  servizi: [
    { href: "/flights", label: "Voli" },
    { href: "/trip-designer", label: "Pianifica il viaggio" },
    { href: "#hotel", label: "Hotel" },
    { href: "/destinations/krakow", label: "Guide" },
    { href: "#esperienze", label: "Esperienze" },
  ],
  azienda: [
    { href: "/chi-siamo", label: "Chi siamo" },
    { href: "/blog", label: "Blog" },
    { href: "#", label: "Lavora con noi" },
    { href: "#", label: "Partner" },
    { href: "#", label: "Stampa" },
  ],
  legale: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Termini di servizio" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/gdpr", label: "GDPR" },
  ],
} as const;
