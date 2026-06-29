import { CITY_IMAGES, getPolandImage } from "@/content/images";

export interface Destination {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  flightPrice: string;
  bestSeason: string;
  highlights: string[];
  mapPosition: { x: number; y: number };
}

function cityImage(slug: string, width = 1200): { image: string; imageAlt: string } {
  const meta = CITY_IMAGES[slug];
  if (!meta) {
    return {
      image: getPolandImage("krakowRynek", width),
      imageAlt: "Polonia",
    };
  }
  return {
    image: getPolandImage(meta.key, width),
    imageAlt: meta.alt,
  };
}

export const destinations: Destination[] = [
  {
    slug: "krakow",
    name: "Kraków",
    description:
      "La perla medievale della Polonia. Un centro storico UNESCO che incanta con la sua atmosfera romantica e vivace.",
    longDescription:
      "Kraków è il cuore culturale della Polonia. Passeggia per la Rynek Główny, visita il castello di Wawel e scopri la vivace Kazimierz. Una città perfetta per un weekend o una settimana intera.",
    ...cityImage("krakow"),
    flightPrice: "da €49",
    bestSeason: "Primavera — Autunno",
    highlights: ["Piazza del Mercato", "Castello di Wawel", "Miniera di sale Wieliczka"],
    mapPosition: { x: 62, y: 78 },
  },
  {
    slug: "warsaw",
    name: "Varsavia",
    description:
      "Capitale dinamica e cosmopolita. Architettura moderna affiancata a un affascinante centro storico ricostruito.",
    longDescription:
      "Varsavia sorprende con il suo mix di storia e modernità. Il Palazzo della Cultura, il quartiere Praga e i parchi reali offrono un'esperienza urbana unica in Europa centrale.",
    ...cityImage("warsaw"),
    flightPrice: "da €45",
    bestSeason: "Maggio — Settembre",
    highlights: ["Città Vecchia", "Lazienki Park", "Museo POLIN"],
    mapPosition: { x: 68, y: 52 },
  },
  {
    slug: "gdansk",
    name: "Gdańsk",
    description:
      "Porto baltico dal fascino nordico. Case colorate, storia marinara e spiagge sabbiose a pochi chilometri.",
    longDescription:
      "Gdańsk è la porta sul Baltico. Długi Targ sul Motława, le cantieri storiche e la vicina Sopot offrono un mix perfetto di cultura, mare e gastronomia.",
    ...cityImage("gdansk"),
    flightPrice: "da €55",
    bestSeason: "Giugno — Agosto",
    highlights: ["Długi Targ", "Westerplatte", "Sopot"],
    mapPosition: { x: 28, y: 22 },
  },
  {
    slug: "wroclaw",
    name: "Wrocław",
    description:
      "La città dei ponti e dei gnomi. Un labirinto di isole, canali e architettura gotica mozzafiato.",
    longDescription:
      "Wrocław è una delle città più fotogeniche d'Europa. Cerca i famosi gnomi nascosti per le strade, esplora l'Ostrów Tumski e goditi la scena gastronomica emergente.",
    ...cityImage("wroclaw"),
    flightPrice: "da €52",
    bestSeason: "Aprile — Ottobre",
    highlights: ["Piazza del Mercato", "Ostrów Tumski", "Caccia ai gnomi"],
    mapPosition: { x: 32, y: 68 },
  },
  {
    slug: "poznan",
    name: "Poznań",
    description:
      "Eleganza rinascimentale e spirito giovane. Famosa per le caprette del municipio (Koziołki) e la vivace scena universitaria.",
    longDescription:
      "Poznań combina storia e innovazione. Il suo centro rinascimentale è tra i più belli del paese, mentre i quartieri creativi offrono arte, caffè e vita notturna.",
    ...cityImage("poznan"),
    flightPrice: "da €48",
    bestSeason: "Maggio — Settembre",
    highlights: ["Piazza del Mercato", "Città Vecchia", "Malta Lake"],
    mapPosition: { x: 38, y: 55 },
  },
  {
    slug: "zakopane",
    name: "Zakopane",
    description:
      "La porta delle Tatra. Montagne maestose, architettura in legno e la migliore cucina montana della Polonia.",
    longDescription:
      "Zakopane è la destinazione perfetta per gli amanti della natura. Trekking estivi, sci invernali e l'atmosfera unica dello stile Zakopane rendono ogni visita indimenticabile.",
    ...cityImage("zakopane"),
    flightPrice: "da €65",
    bestSeason: "Dicembre — Marzo / Giugno — Settembre",
    highlights: ["Montagne Tatra", "Krupówki", "Morskie Oko"],
    mapPosition: { x: 58, y: 88 },
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
