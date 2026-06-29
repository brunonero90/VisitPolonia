import Link from "next/link";
import { ArrowUpRight, Share2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { COMMUNITY_CHANNELS } from "@/lib/data/trust";
import { cn } from "@/lib/utils";

function ChannelIcon({ id }: { id: string }) {
  if (id === "instagram") return <Share2 className="size-5" />;
  if (id === "tiktok") {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
      </svg>
    );
  }
  if (id === "youtube") {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    );
  }
  if (id === "pinterest") {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.43 7.63 11.17-.1-.95-.02-2.1.24-3.14l1.7-7.2s-.43-.86-.43-2.13c0-2 1.16-3.5 2.6-3.5 1.23 0 1.82.92 1.82 2.03 0 1.24-.79 3.1-1.2 4.82-.34 1.44.73 2.62 2.17 2.62 2.6 0 4.6-2.74 4.6-6.7 0-3.5-2.52-5.95-6.12-5.95-4.17 0-6.62 3.13-6.62 6.37 0 1.26.49 2.62 1.1 3.35.12.15.14.28.1.43l-.4 1.62c-.06.26-.2.32-.47.19-1.75-.82-2.85-3.37-2.85-5.42 0-4.42 3.21-8.48 9.26-8.48 4.86 0 8.64 3.46 8.64 8.09 0 4.83-3.05 8.72-7.28 8.72-1.42 0-2.76-.74-3.22-1.62l-.88 3.35c-.32 1.24-1.18 2.8-1.76 3.75 1.32.41 2.72.63 4.17.63 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
      </svg>
    );
  }
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export function CommunitySection() {
  return (
    <section className="py-16 md:py-20" aria-labelledby="community-heading">
      <Container>
        <SectionHeader
          eyebrow="Community"
          title="Seguici nel viaggio"
          description="Itinerari, consigli e scoperte dalla Polonia — seguici quando pubblichiamo nuovi contenuti."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_CHANNELS.map((channel) => {
            const isInternal = channel.href.startsWith("#");
            const className = cn(
              "group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-premium transition-all hover:border-gold/40 hover:shadow-premium-lg",
              "bg-gradient-to-br",
              channel.color
            );

            const content = (
              <>
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-white/80 text-charcoal shadow-sm">
                    <ChannelIcon id={channel.id} />
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-charcoal">
                  {channel.name}
                </h3>
                <p className="text-sm font-medium text-gold">{channel.handle}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {channel.description}
                </p>
              </>
            );

            if (isInternal) {
              return (
                <Link key={channel.id} href={channel.href} className={className}>
                  {content}
                </Link>
              );
            }

            return (
              <a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
