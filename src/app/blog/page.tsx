import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  BLOG_SECONDARY_SLUGS,
  BLOG_WEEKEND_COST_SLUGS,
  getBlogPostsBySlugs,
} from "@/content/blog";
import type { BlogPost } from "@/content/blog";
import { Container } from "@/components/ui/container";
import {
  getBlogIndexSectionHeadingId,
  getBlogPostCardDescriptionId,
  getBlogPostCardTitleId,
  getBlogReadArticleLabel,
} from "@/lib/blog-semantics";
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
  const weekendPosts = getBlogPostsBySlugs(BLOG_WEEKEND_COST_SLUGS);
  const secondaryPosts = getBlogPostsBySlugs(BLOG_SECONDARY_SLUGS);

  return (
    <div className="bg-cream">
      <section
        className="border-b border-border bg-charcoal py-12 text-white md:py-16"
        aria-labelledby="blog-index-title"
        aria-describedby="blog-index-description"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-gold">
              <BookOpen className="size-5" aria-hidden />
              <span className="text-sm font-medium tracking-widest uppercase">
                Blog
              </span>
            </div>
            <h1
              id="blog-index-title"
              className="font-heading text-3xl font-semibold md:text-4xl"
            >
              {title}
            </h1>
            <p
              id="blog-index-description"
              className="mt-4 leading-relaxed text-white/80"
            >
              {description}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-14">
            <BlogPostSection
              heading="Guide ai costi weekend"
              intro="Stime oneste per voli, hotel e cibo a Cracovia, Varsavia, Danzica e Zakopane — fasce indicative, non preventivi."
              posts={weekendPosts}
            />
            <BlogPostSection
              heading="Altri approfondimenti"
              intro="Confronti tra destinazioni, rotte dalla Sicilia e guide stagionali."
              posts={secondaryPosts}
            />
          </div>
        </Container>
      </section>
    </div>
  );
}

function BlogPostSection({
  heading,
  intro,
  posts,
}: {
  heading: string;
  intro: string;
  posts: BlogPost[];
}) {
  const headingId = getBlogIndexSectionHeadingId(heading);

  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="font-heading text-2xl font-semibold text-charcoal"
      >
        {heading}
      </h2>
      <p className="mt-2 text-muted-foreground">{intro}</p>
      <ul className="mt-8 space-y-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogPostCard post={post} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function BlogPostCard({ post }: { post: BlogPost }) {
  const titleId = getBlogPostCardTitleId(post.slug);
  const descriptionId = getBlogPostCardDescriptionId(post.slug);

  return (
    <article
      className="rounded-2xl border border-border bg-white p-6 shadow-premium transition-all hover:border-gold/40"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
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
      <h3
        id={titleId}
        className="mt-2 font-heading text-xl font-semibold text-charcoal md:text-2xl"
      >
        <Link
          href={`/blog/${post.slug}`}
          className="hover:text-polish-red"
        >
          {post.title}
        </Link>
      </h3>
      <p
        id={descriptionId}
        className="mt-3 leading-relaxed text-muted-foreground"
      >
        {post.excerpt}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-charcoal underline-offset-2 hover:underline"
        aria-label={getBlogReadArticleLabel(post.title)}
      >
        Leggi l&apos;articolo
        <ArrowRight className="size-4 text-gold" aria-hidden />
      </Link>
    </article>
  );
}
