import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { founderStory } from "@/content/founder-story";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: founderStory.title,
  description: founderStory.description,
  openGraph: {
    title: `${founderStory.title} | ${siteConfig.name}`,
    description: founderStory.description,
  },
  alternates: {
    canonical: `${siteConfig.url}/chi-siamo`,
  },
};

export default function ChiSiamoPage() {
  return (
    <div className="bg-cream">
      <section className="border-b border-border bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <Heart className="size-5" />
              <span className="text-sm font-medium tracking-widest uppercase">
                Il progetto
              </span>
            </div>
            <h1 className="font-heading text-3xl font-semibold text-charcoal md:text-4xl">
              {founderStory.title}
            </h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {founderStory.description}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <article className="prose prose-neutral mx-auto max-w-3xl prose-headings:font-heading prose-headings:text-charcoal prose-p:text-muted-foreground prose-a:text-charcoal">
            {founderStory.sections.map((section) => (
              <section key={section.id} className="mb-12">
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </section>
            ))}

            <h2>Pagine legali</h2>
            <ul>
              {founderStory.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>
    </div>
  );
}
