export interface BlogPostLink {
  href: string;
  label: string;
}

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  sections: BlogSection[];
  relatedLinks: BlogPostLink[];
}

export interface BlogInlineLink {
  phrase: string;
  href: string;
}
