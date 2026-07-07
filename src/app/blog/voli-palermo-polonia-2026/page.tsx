import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { getBlogPost } from "@/content/blog";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/seo";
import { ArticleJsonLd } from "@/components/seo/article-json-ld";
import {
  BLOG_CTA_TRUST_NOTE,
  getBlogArticleLabel,
  getBlogBackLinkLabel,
  getBlogBudgetCtaLabel,
  getBlogRelatedLinkLabel,
  getBlogSectionHeadingId,
} from "@/lib/blog-semantics";
import { cn } from "@/lib/utils";

const SLUG = "voli-palermo-polonia-2026";

const INLINE_LINKS = [
  {
    phrase: "Voli da Palermo a Cracovia",
    href: "/voli/palermo/krakow",
  },
  {
    phrase: "Voli da Palermo a Varsavia",
    href: "/voli/palermo/warsaw",
  },
  {
    phrase: "Voli da Palermo a Danzica",
    href: "/voli/palermo/gdansk",
  },
  {
    phrase: "Voli da Palermo a Poznań",
    href: "/voli/palermo/poznan",
  },
  {
    phrase: "Voli da Palermo a Katowice",
    href: "/voli/palermo/katowice",
  },
  {
    phrase: "calcolatore di budget",
    href: "/strumenti/budget-viaggio-polonia",
  },
  {
    phrase: "guida a Cracovia",
    href: "/destinations/krakow",
  },
  {
    phrase: "weekend a Kraków",
    href: "/blog/weekend-krakow-2026",
  },
] as const;

export function generateMetadata(): Metadata {
  const post = getBlogPost(SLUG);
  if (!post) return {};

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.keywords,
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.metaDescription,
    },
    alternates: {
      canonical: `${siteConfig.url}/blog/${SLUG}`,
    },
  };
}

export default function VoliPalermoPolonia2026BlogPost() {
  const post = getBlogPost(SLUG);
  if (!post) notFound();

  return (
    <div className="bg-cream">
      <ArticleJsonLd post={post} />
      <section
        className="border-b border-border bg-charcoal py-12 text-white md:py-16"
        aria-labelledby="blog-article-title"
        aria-describedby="blog-article-intro"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <BookOpen className="size-5" aria-hidden />
              <Link
                href="/blog"
                className="text-sm font-medium tracking-widest uppercase hover:underline"
                aria-label={getBlogBackLinkLabel(post.title)}
              >
                Blog
              </Link>
            </div>
            <time
              dateTime={post.publishedAt}
              className="text-sm text-white/70"
            >
              {new Date(post.publishedAt).toLocaleDateString("it-IT", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <h1
              id="blog-article-title"
              className="mt-2 font-heading text-3xl font-semibold md:text-4xl"
            >
              {post.title}
            </h1>
            <p
              id="blog-article-intro"
              className="mt-4 leading-relaxed text-white/80"
            >
              {post.intro}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <article
            className="mx-auto max-w-3xl space-y-12"
            aria-label={getBlogArticleLabel(post.title)}
          >
            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={getBlogSectionHeadingId(section.id)}
              >
                <h2
                  id={getBlogSectionHeadingId(section.id)}
                  className="font-heading text-2xl font-semibold text-charcoal"
                >
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={`${section.id}-${i}`}
                    className="mt-4 leading-relaxed text-muted-foreground"
                  >
                    {renderParagraphWithLinks(paragraph)}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </Container>
      </section>

      <section
        className="border-t border-border bg-white py-12 md:py-16"
        aria-labelledby="blog-planning-title"
        aria-describedby="blog-planning-trust"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2
              id="blog-planning-title"
              className="font-heading text-2xl font-semibold text-charcoal"
            >
              Rotte e strumenti da Palermo
            </h2>
            <p
              id="blog-planning-trust"
              className="mt-3 text-sm leading-relaxed text-muted-foreground"
            >
              {BLOG_CTA_TRUST_NOTE}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {post.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-label={getBlogRelatedLinkLabel(
                      link.label,
                      link.href
                    )}
                    className="flex items-center gap-2 text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    <ArrowRight className="size-4 text-gold" aria-hidden />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/strumenti/budget-viaggio-polonia"
              aria-label={getBlogBudgetCtaLabel()}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-10 inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
              )}
            >
              Calcola il budget per la Polonia
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}

function renderParagraphWithLinks(paragraph: string) {
  for (const { phrase, href } of INLINE_LINKS) {
    if (paragraph.includes(phrase)) {
      const [before, after] = paragraph.split(phrase);
      return (
        <>
          {before}
          <Link
            href={href}
            className="font-medium text-charcoal underline-offset-2 hover:underline"
          >
            {phrase}
          </Link>
          {after}
        </>
      );
    }
  }
  return paragraph;
}
