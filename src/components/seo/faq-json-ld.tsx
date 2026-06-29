import type { ComparisonFaqItem } from "@/lib/comparison-faq-schema";
import { getComparisonFaqPageJsonLd } from "@/lib/comparison-faq-schema";

export function FaqJsonLd({ items }: { items: ComparisonFaqItem[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getComparisonFaqPageJsonLd(items)),
      }}
    />
  );
}
