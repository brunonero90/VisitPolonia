import {
  getCurrentSeason,
  getHeroById,
  HERO_VARIANTS,
  type HeroVariant,
  type SeasonalTheme,
} from "@/content/seasonal";
import { getPolandImage, type PolandImageKey } from "@/content/images";

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageKey: PolandImageKey;
  variant: HeroVariant;
  season: SeasonalTheme;
}

export interface IHeroService {
  getCurrentSeason(): SeasonalTheme;
  getHeroVariant(id: string): HeroVariant;
  getAllHeroVariants(): HeroVariant[];
  buildHeroContent(variant: HeroVariant, season?: SeasonalTheme): HeroContent;
  getHomepageHero(heroId?: string): HeroContent;
}

export class MockHeroService implements IHeroService {
  getCurrentSeason(): SeasonalTheme {
    return getCurrentSeason();
  }

  getHeroVariant(id: string): HeroVariant {
    return getHeroById(id);
  }

  getAllHeroVariants(): HeroVariant[] {
    return HERO_VARIANTS;
  }

  buildHeroContent(
    variant: HeroVariant,
    season = getCurrentSeason()
  ): HeroContent {
    return {
      eyebrow: season.eyebrow,
      title: variant.headline,
      subtitle: variant.subline,
      imageUrl: getPolandImage(variant.imageKey, 1920),
      imageKey: variant.imageKey,
      variant,
      season,
    };
  }

  getHomepageHero(heroId?: string): HeroContent {
    const season = getCurrentSeason();
    const variant = heroId ? getHeroById(heroId) : getHeroById(season.defaultHeroId);
    return this.buildHeroContent(variant, season);
  }
}
