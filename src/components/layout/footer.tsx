import Link from "next/link";
import { Share2, Globe, MessageCircle, Video, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";
import { destinations } from "@/lib/data/destinations";
import { FOOTER_TRUST_NOTE, getFooterLinkLabel } from "@/lib/footer-trust";

const footerLinks = {
  destinazioni: destinations.map((d) => ({
    label: d.name,
    href: `/destinations/${d.slug}`,
  })),
  servizi: [
    { label: "Voli", href: "/flights" },
    { label: "Pianifica il viaggio", href: "/trip-designer" },
    { label: "Budget viaggio", href: "/strumenti/budget-viaggio-polonia" },
    { label: "Confronta destinazioni", href: "/confronta" },
  ],
  azienda: [
    { label: "Chi siamo", href: "/chi-siamo" },
    { label: "Blog", href: "/blog" },
    { label: "Lavora con noi", href: "mailto:info@visitpolonia.it?subject=Lavora%20con%20noi" },
    { label: "Partner", href: "mailto:info@visitpolonia.it?subject=Partnership" },
    { label: "Stampa", href: "mailto:info@visitpolonia.it?subject=Richiesta%20stampa" },
  ],
  legale: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Termini di servizio", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "GDPR", href: "/gdpr" },
  ],
};

const socialLinks = [
  { icon: Share2, href: "https://instagram.com", label: "Instagram" },
  { icon: Globe, href: "https://facebook.com", label: "Facebook" },
  { icon: MessageCircle, href: "https://twitter.com", label: "Twitter" },
  { icon: Video, href: "https://youtube.com", label: "YouTube" },
];

const languages = [
  { code: "it", label: "Italiano", active: true },
  { code: "pl", label: "Polski", active: false },
  { code: "en", label: "English", active: false },
];

export function Footer() {
  return (
    <footer
      className="border-t border-border bg-white pt-16 pb-8"
      aria-describedby="footer-trust-note"
    >
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-heading text-xl font-semibold text-charcoal"
            >
              Visit<span className="text-polish-red">Polonia</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              La Polonia come non l&apos;hai mai vista. Consigli autentici da
              un italiano che vive in Polonia.
            </p>
            <p
              id="footer-trust-note"
              className="mt-3 text-xs leading-relaxed text-muted-foreground"
            >
              {FOOTER_TRUST_NOTE}
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                  aria-label={social.label}
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn title="Destinazioni" links={footerLinks.destinazioni} />
          <FooterColumn title="Servizi" links={footerLinks.servizi} />
          <FooterColumn title="Azienda" links={footerLinks.azienda} />
          <FooterColumn title="Legale" links={footerLinks.legale} />
        </div>

        <Separator className="my-8" />

        {/* Contact & language */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            <a
              href="mailto:info@visitpolonia.it"
              className="flex items-center gap-1.5 transition-colors hover:text-charcoal"
            >
              <Mail className="size-3.5" />
              info@visitpolonia.it
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              Varsavia, Polonia
            </span>
          </div>

          <div className="flex items-center gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  lang.active
                    ? "bg-charcoal text-white"
                    : "text-muted-foreground hover:bg-muted"
                }`}
                aria-current={lang.active ? "true" : undefined}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} VisitPolonia. Tutti i diritti
          riservati.
        </p>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-charcoal">{title}</h3>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("mailto:") ? (
              <a
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-charcoal"
                aria-label={getFooterLinkLabel(link.label, link.href)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-charcoal"
                aria-label={getFooterLinkLabel(link.label, link.href)}
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
