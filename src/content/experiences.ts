import { getPolandImage, type PolandImageKey } from "@/content/images";

export interface Experience {
  id: string;
  title: string;
  description: string;
  imageKey: PolandImageKey;
  image: string;
  category: string;
}

export const experiences: Experience[] = [
  {
    id: "christmas-markets",
    title: "Mercatini di Natale",
    description:
      "I mercatini polacchi sono tra i più magici d'Europa. Luci, vin brulé e artigianato tradizionale.",
    imageKey: "christmasKrakow",
    image: getPolandImage("christmasKrakow", 800),
    category: "Stagionale",
  },
  {
    id: "castles",
    title: "Castelli",
    description:
      "Oltre 500 castelli e palazzi. Dal Wawel al Malbork, la più grande fortezza in mattoni del mondo.",
    imageKey: "malborkCastle",
    image: getPolandImage("malborkCastle", 800),
    category: "Cultura",
  },
  {
    id: "lakes",
    title: "Laghi",
    description:
      "Le Masuria offrono oltre 2.000 laghi. Vela, kayak e tramonti indimenticabili nella natura incontaminata.",
    imageKey: "masuriaAerial",
    image: getPolandImage("masuriaAerial", 800),
    category: "Natura",
  },
  {
    id: "mountains",
    title: "Montagne",
    description:
      "Le Tatra e i Bieszczady regalano trekking estivi e sci invernali a due ore di volo dall'Italia.",
    imageKey: "morskieOko",
    image: getPolandImage("morskieOko", 800),
    category: "Avventura",
  },
  {
    id: "museums",
    title: "Musei",
    description:
      "Dal museo di Auschwitz-Birkenau al POLIN di Varsavia: storia profonda e musei d'avanguardia.",
    imageKey: "warsawOldTown",
    image: getPolandImage("warsawOldTown", 800),
    category: "Cultura",
  },
  {
    id: "traditional-food",
    title: "Cucina Tradizionale",
    description:
      "Pierogi, żurek e bigos. Una tradizione culinaria ricca che sorprende ogni palato italiano.",
    imageKey: "pierogiCooked",
    image: getPolandImage("pierogiCooked", 800),
    category: "Gastronomia",
  },
  {
    id: "nightlife",
    title: "Vita Notturna",
    description:
      "Varsavia e Kraków offrono una scena notturna vibrante: rooftop bar, club e locali sotterranei.",
    imageKey: "krakowNightlife",
    image: getPolandImage("krakowNightlife", 800),
    category: "Intrattenimento",
  },
  {
    id: "spa",
    title: "Spa & Terme",
    description:
      "Terme storiche e spa di lusso. Rilassati nelle acque curative di Zakopane e della Polonia settentrionale.",
    imageKey: "spaBukovina",
    image: getPolandImage("spaBukovina", 800),
    category: "Benessere",
  },
];
