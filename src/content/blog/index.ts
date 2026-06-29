import { natalePolonia2026Post } from "./natale-polonia-2026";
import { voliPalermoPolonia2026Post } from "./voli-palermo-polonia-2026";
import { poloniaEuropa2026Post } from "./polonia-europa-2026";
import { weekendKrakow2026Post } from "./weekend-krakow-2026";
import type { BlogPost } from "./types";

export type { BlogPostLink, BlogSection, BlogPost } from "./types";

export const BLOG_POSTS: BlogPost[] = [
  natalePolonia2026Post,
  voliPalermoPolonia2026Post,
  weekendKrakow2026Post,
  poloniaEuropa2026Post,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
