import type { PolandImageKey } from "@/content/images";

export type SeasonId =
  | "christmas"
  | "winter-ski"
  | "romantic"
  | "spring"
  | "summer"
  | "autumn";

export interface SeasonalTheme {
  id: SeasonId;
  label: string;
  eyebrow: string;
  heroTint: string;
  defaultHeroId: string;
  accentGradient: string;
}

const SEASONS: Record<SeasonId, SeasonalTheme> = {
  christmas: {
    id: "christmas",
    label: "Natale in Polonia",
    eyebrow: "Mercatini, neve e luci dorate",
    heroTint: "from-charcoal/50 via-charcoal/30 to-red-950/40",
    defaultHeroId: "christmas",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.52 0.22 25 / 0.08), transparent 60%)",
  },
  "winter-ski": {
    id: "winter-ski",
    label: "Sci e montagne",
    eyebrow: "Tatra, terme e neve polacca",
    heroTint: "from-slate-900/50 via-charcoal/30 to-blue-950/30",
    defaultHeroId: "zakopane",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.55 0.05 260 / 0.1), transparent 60%)",
  },
  romantic: {
    id: "romantic",
    label: "San Valentino in Polonia",
    eyebrow: "Città romantiche, luce soffusa",
    heroTint: "from-charcoal/45 via-rose-950/20 to-charcoal/70",
    defaultHeroId: "krakow",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.55 0.12 15 / 0.08), transparent 60%)",
  },
  spring: {
    id: "spring",
    label: "Primavera polacca",
    eyebrow: "Fiori, parchi e città che si risvegliano",
    heroTint: "from-charcoal/40 via-emerald-950/15 to-charcoal/65",
    defaultHeroId: "warsaw",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.65 0.1 145 / 0.08), transparent 60%)",
  },
  summer: {
    id: "summer",
    label: "Estate al mare e nei laghi",
    eyebrow: "Masuria, Baltico e giornate lunghe",
    heroTint: "from-charcoal/35 via-sky-950/20 to-charcoal/60",
    defaultHeroId: "masuria",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.6 0.08 230 / 0.1), transparent 60%)",
  },
  autumn: {
    id: "autumn",
    label: "Autunno dorato",
    eyebrow: "Foreste, castelli e luce calda",
    heroTint: "from-charcoal/45 via-amber-950/25 to-charcoal/70",
    defaultHeroId: "krakow",
    accentGradient:
      "radial-gradient(ellipse at top, oklch(0.72 0.11 75 / 0.12), transparent 60%)",
  },
};

/** Map calendar month (0–11) to seasonal theme */
export function getSeasonForMonth(month: number): SeasonalTheme {
  if (month === 11) return SEASONS.christmas;
  if (month === 0) return SEASONS["winter-ski"];
  if (month === 1) return SEASONS.romantic;
  if (month >= 2 && month <= 4) return SEASONS.spring;
  if (month >= 5 && month <= 7) return SEASONS.summer;
  return SEASONS.autumn;
}

export function getCurrentSeason(): SeasonalTheme {
  return getSeasonForMonth(new Date().getMonth());
}

export interface HeroVariant {
  id: string;
  imageKey: PolandImageKey;
  imageAlt: string;
  headline: string;
  subline: string;
}

export const HERO_VARIANTS: HeroVariant[] = [
  {
    id: "krakow",
    imageKey: "hero",
    imageAlt: "Kraków — Piazza del Mercato all'alba",
    headline: "La Polonia ti sorprenderà.",
    subline: "Kraków, Wawel e una storia che si respira in ogni piazza.",
  },
  {
    id: "warsaw",
    imageKey: "warsawSkyline",
    imageAlt: "Skyline di Varsavia al tramonto",
    headline: "Varsavia non dorme mai.",
    subline: "Capitale audace, musei d'avanguardia e vita notturna vibrante.",
  },
  {
    id: "gdansk",
    imageKey: "gdanskWaterfront",
    imageAlt: "Gdańsk — mercato sul Motława e facciate colorate",
    headline: "Il Baltico ti aspetta.",
    subline: "Case colorate, storia marinara e brezza del nord.",
  },
  {
    id: "zakopane",
    imageKey: "zakopaneGiewont",
    imageAlt: "Giewont e le Tatra da Zakopane",
    headline: "Montagne a due ore di volo.",
    subline: "Tatra, sci, terme e cucina di montagna autentica.",
  },
  {
    id: "masuria",
    imageKey: "masuriaAerial",
    imageAlt: "Laghi della Masuria visti dall'alto",
    headline: "Mille laghi, zero stress.",
    subline: "Masuria: vela, natura e tramonti che non dimentichi.",
  },
  {
    id: "christmas",
    imageKey: "christmasKrakow",
    imageAlt: "Mercatino di Natale a Kraków",
    headline: "La magia del Natale polacco.",
    subline: "Mercatini tra i più belli d'Europa, luci e vin brulé.",
  },
  {
    id: "baltic",
    imageKey: "gdanskHarbour",
    imageAlt: "Porto di Gdańsk al tramonto",
    headline: "Costa baltica da scoprire.",
    subline: "Sopot, spiagge sabbiose e atmosfera nordica accessibile.",
  },
  {
    id: "tatra",
    imageKey: "morskieOko",
    imageAlt: "Lago Morskie Oko nelle Tatra",
    headline: "Natura che toglie il fiato.",
    subline: "Sentieri alpini, laghi d'altura e aria pulita.",
  },
];

export function getHeroById(id: string): HeroVariant {
  return HERO_VARIANTS.find((h) => h.id === id) ?? HERO_VARIANTS[0];
}

export const HERO_STORAGE_KEY = "vp-hero-index";
