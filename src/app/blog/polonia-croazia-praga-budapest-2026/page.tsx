import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { getBlogPost } from "@/content/blog";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/seo";
import { ArticleJsonLd } from "@/components/seo/article-json-ld";
import { cn } from "@/lib/utils";

const SLUG = "polonia-croazia-praga-budapest-2026";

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

export default function PoloniaEuropa2026BlogPost() {
  const post = getBlogPost(SLUG);
  if (!post) notFound();

  return (
    <div className="bg-cream">
      <ArticleJsonLd post={post} />
      <section className="border-b border-border bg-charcoal py-12 text-white md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <BookOpen className="size-5" />
              <Link
                href="/blog"
                className="text-sm font-medium tracking-widest uppercase hover:underline"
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
            <h1 className="mt-2 font-heading text-3xl font-semibold md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 leading-relaxed text-white/80">{post.intro}</p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <article className="mx-auto max-w-3xl space-y-12">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="font-heading text-2xl font-semibold text-charcoal">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={`${section.id}-${i}`}
                    className="mt-4 leading-relaxed text-muted-foreground"
                  >
                    {renderParagraphWithLinks(paragraph, section.id, i)}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </Container>
      </section>

      <section className="border-t border-border bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-heading text-2xl font-semibold text-charcoal">
              Pianifica il viaggio
            </h2>
            <p className="mt-3 text-muted-foreground">
              Confronti dettagliati, strumenti e guide in italiano:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {post.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    <ArrowRight className="size-4 text-gold" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/strumenti/budget-viaggio-polonia"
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

function renderParagraphWithLinks(
  paragraph: string,
  sectionId: string,
  index: number
) {
  const linkPatterns: { phrase: string; href: string }[] = [
    {
      phrase: "Polonia vs Croazia",
      href: "/confronta/polonia-vs-croazia",
    },
    { phrase: "Polonia vs Praga", href: "/confronta/polonia-vs-praga" },
    {
      phrase: "Polonia vs Budapest",
      href: "/confronta/polonia-vs-budapest",
    },
    {
      phrase: "Confronta destinazioni",
      href: "/confronta",
    },
    {
      phrase: "calcolatore di budget",
      href: "/strumenti/budget-viaggio-polonia",
    },
  ];

  for (const { phrase, href } of linkPatterns) {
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
