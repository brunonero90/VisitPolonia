import {
  DISCOVERY_STORY_IMAGE_KEYS,
  getPolandImage,
  type PolandImageKey,
} from "@/content/images";

export interface DiscoveryStory {
  id: string;
  image: string;
  alt: string;
  headline: string;
  body: string;
  cta?: {
    label: string;
    href: string;
  };
  isFinale?: boolean;
}

export interface DiscoveryStatistic {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  formatThousands?: boolean;
}

const storyContent: Omit<DiscoveryStory, "image">[] = [
  {
    id: "krakow",
    alt: "Vista aerea della Piazza del Mercato di Kraków all'alba",
    headline: "La città medievale più sorprendente d'Europa.",
    body: "Passeggia tra castelli, piazze storiche e caffè che sembrano usciti da un film.",
    cta: { label: "Scopri Cracovia", href: "/destinations/krakow" },
  },
  {
    id: "warsaw",
    alt: "Skyline di Varsavia al tramonto con il Palazzo della Cultura",
    headline: "La capitale che nessuno si aspetta.",
    body: "Moderna, elegante e piena di energia.",
    cta: { label: "Scopri Varsavia", href: "/destinations/warsaw" },
  },
  {
    id: "gdansk",
    alt: "Waterfront storico di Gdańsk con riflessi sull'acqua",
    headline: "La perla del Baltico.",
    body: "Colori, storia e mare in una sola città.",
    cta: { label: "Scopri Gdańsk", href: "/destinations/gdansk" },
  },
  {
    id: "masuria",
    alt: "Laghi della Masuria visti dall'alto, Giżycko",
    headline: "Migliaia di laghi.",
    body: "Un paradiso europeo ancora poco conosciuto.",
  },
  {
    id: "tatra",
    alt: "Lago di montagna Morskie Oko nelle Tatra",
    headline: "Le montagne più belle dell'Est Europa.",
    body: "Escursioni, neve e panorami mozzafiato.",
    cta: { label: "Scopri Zakopane", href: "/destinations/zakopane" },
  },
  {
    id: "christmas",
    alt: "Mercatino di Natale sulla Piazza del Mercato di Kraków",
    headline: "Il Natale come nelle favole.",
    body: "Mercatini, luci e atmosfera unica.",
  },
  {
    id: "food",
    alt: "Pierogi fatti a mano su tagliere di legno",
    headline: "Preparati a mangiare.",
    body: "Pierogi, Żurek, Bigos e molto altro.",
  },
  {
    id: "spa",
    alt: "Piscine termali Termy Bukovina con vista sulle montagne",
    headline: "Relax a metà prezzo.",
    body: "Hotel di lusso che costano meno di un weekend in Italia.",
  },
  {
    id: "family",
    alt: "Vicoli del centro storico di Kraków",
    headline: "Perfetta per le famiglie.",
    body: "Pulita, sicura e piena di attività.",
  },
  {
    id: "finale",
    alt: "Panorama delle montagne Tatra dalla valle",
    headline: "Il viaggio che non ti aspettavi.",
    body: "La Polonia è molto più di quello che immagini.",
    cta: { label: "Organizza il tuo viaggio", href: "#cerca" },
    isFinale: true,
  },
];

export const discoveryStories: DiscoveryStory[] = storyContent.map(
  (story, i) => ({
    ...story,
    image: getPolandImage(
      DISCOVERY_STORY_IMAGE_KEYS[i] as PolandImageKey,
      1920
    ),
  })
);

export const discoveryStatistics: DiscoveryStatistic[] = [
  { id: "unesco", value: 38, label: "siti UNESCO" },
  { id: "lakes", value: 17000, formatThousands: true, label: "laghi" },
  { id: "parks", value: 23, label: "parchi nazionali" },
  { id: "history", value: 1000, suffix: "+", label: "anni di storia" },
  { id: "castles", value: 500, suffix: "+", label: "castelli" },
  { id: "visitors", value: 20, suffix: "M+", label: "visitatori all'anno" },
];

export const DISCOVERY_PANEL_COUNT = discoveryStories.length + 1;
