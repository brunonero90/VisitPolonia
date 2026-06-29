import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getPolandImage, getImageAlt, IMAGE_BLUR } from "@/lib/data/images";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface CityFoodSectionProps {
  guide: DestinationGuide;
}

export function CityFoodSection({ guide }: CityFoodSectionProps) {
  return (
    <section
      className="border-y border-border bg-cream py-16 md:py-20"
      aria-labelledby="food-heading"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2
              id="food-heading"
              className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
            >
              Cosa mangiare a {guide.cityName}
            </h2>
            <p className="mt-3 text-muted-foreground">
              Sapori locali che vale la pena cercare apposta — spesso a prezzi
              che in Italia ti farebbero sorridere.
            </p>

            <ul className="mt-8 space-y-5">
              {guide.food.map((dish) => (
                <li key={dish.name}>
                  <h3 className="font-heading text-lg font-semibold text-charcoal">
                    {dish.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {dish.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-premium-lg">
            <Image
              src={getPolandImage(guide.foodImageKey, 800)}
              alt={getImageAlt(guide.foodImageKey)}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={IMAGE_BLUR}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
