import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/content/blog";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/seo";

const title = "Guide e approfondimenti";
const description =
  "Articoli e guide per pianificare un viaggio in Polonia e confrontare destinazioni in Europa centrale — tono onesto, in italiano.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const posts = [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div className="bg-cream">
      <section className="border-b border-border bg-charcoal py-12 text-white md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <BookOpen className="size-5" />
              <span className="text-sm font-medium tracking-widest uppercase">
                Blog
              </span>
            </div>
            <h1 className="font-heading text-3xl font-semibold md:text-4xl">
              {title}
            </h1>
            <p className="mt-4 leading-relaxed text-white/80">{description}</p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <ul className="mx-auto max-w-3xl space-y-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="rounded-2xl border border-border bg-white p-6 shadow-premium transition-all hover:border-gold/40">
                  <time
                    dateTime={post.publishedAt}
                    className="text-xs font-medium tracking-wide text-muted-foreground uppercase"
                  >
                    {new Date(post.publishedAt).toLocaleDateString("it-IT", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h2 className="mt-2 font-heading text-xl font-semibold text-charcoal md:text-2xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-polish-red"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    Leggi l&apos;articolo
                    <ArrowRight className="size-4 text-gold" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
