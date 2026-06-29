import type { BlogPost } from "@/content/blog/types";
import { getArticleJsonLd } from "@/lib/blog-seo";

export function ArticleJsonLd({ post }: { post: BlogPost }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getArticleJsonLd(post)) }}
    />
  );
}
