import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getPolandImage, getImageAlt, IMAGE_BLUR } from "@/lib/data/images";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface TopAttractionsProps {
  guide: DestinationGuide;
}

export function TopAttractions({ guide }: TopAttractionsProps) {
  return (
    <section
      className="bg-charcoal py-16 text-white md:py-20"
      aria-labelledby="attractions-heading"
    >
      <Container>
        <h2
          id="attractions-heading"
          className="font-heading text-3xl font-semibold md:text-4xl"
        >
          Cosa vedere a {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Le attrazioni imperdibili, con il tempo che ti serve per gustarle
          davvero.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guide.attractions.map((attraction, i) => (
            <article
              key={attraction.name}
              className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? "aspect-[4/3]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={getPolandImage(attraction.imageKey, 600)}
                  alt={getImageAlt(attraction.imageKey, attraction.name)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-heading text-lg font-semibold">
                    {attraction.name}
                  </h3>
                </div>
              </div>
              <p className="p-4 text-sm leading-relaxed text-white/75">
                {attraction.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
