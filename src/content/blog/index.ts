import { weekendZakopane2026Post } from "./weekend-zakopane-2026";
import { weekendDanzica2026Post } from "./weekend-danzica-2026";
import { weekendVarsavia2026Post } from "./weekend-varsavia-2026";
import { natalePolonia2026Post } from "./natale-polonia-2026";
import { voliPalermoPolonia2026Post } from "./voli-palermo-polonia-2026";
import { poloniaEuropa2026Post } from "./polonia-europa-2026";
import { weekendKrakow2026Post } from "./weekend-krakow-2026";
import type { BlogPost } from "./types";

export type { BlogPostLink, BlogSection, BlogPost } from "./types";

export const BLOG_POSTS: BlogPost[] = [
  weekendZakopane2026Post,
  weekendDanzica2026Post,
  weekendVarsavia2026Post,
  natalePolonia2026Post,
  voliPalermoPolonia2026Post,
  weekendKrakow2026Post,
  poloniaEuropa2026Post,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Weekend cost guide cluster (SPRINT-0033 hub) */
export const BLOG_WEEKEND_COST_SLUGS = [
  "weekend-krakow-2026",
  "weekend-varsavia-2026",
  "weekend-danzica-2026",
  "weekend-zakopane-2026",
] as const;

/** Pillar, southern routes, seasonal */
export const BLOG_SECONDARY_SLUGS = [
  "polonia-croazia-praga-budapest-2026",
  "voli-palermo-polonia-2026",
  "natale-polonia-2026",
] as const;

export function getBlogPostsBySlugs(
  slugs: readonly string[],
): BlogPost[] {
  return slugs
    .map((slug) => getBlogPost(slug))
    .filter((post): post is BlogPost => post !== undefined);
}
