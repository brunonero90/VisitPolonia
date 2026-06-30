import { getPolandImage } from "@/content/images";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  aspect: "tall" | "wide" | "square";
}

/** Emotional journey through iconic Poland — cities, nature, food, culture, seasons */
export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: getPolandImage("krakowAerial", 600),
    alt: "Kraków — Piazza del Mercato dall'alto",
    aspect: "tall",
  },
  {
    id: "2",
    src: getPolandImage("warsawSkyline", 900),
    alt: "Varsavia — skyline al tramonto",
    aspect: "wide",
  },
  {
    id: "3",
    src: getPolandImage("morskieOko", 600),
    alt: "Morskie Oko — lago di montagna nelle Tatra",
    aspect: "square",
  },
  {
    id: "4",
    src: getPolandImage("gdanskWaterfront", 600),
    alt: "Gdańsk — case colorate sul porto",
    aspect: "tall",
  },
  {
    id: "5",
    src: getPolandImage("masuriaAerial", 900),
    alt: "Masuria — laghi visti dal drone",
    aspect: "wide",
  },
  {
    id: "6",
    src: getPolandImage("christmasKrakow", 600),
    alt: "Kraków — mercatino di Natale",
    aspect: "square",
  },
  {
    id: "7",
    src: getPolandImage("wroclawMarket", 600),
    alt: "Wrocław — piazza del mercato di notte",
    aspect: "tall",
  },
  {
    id: "8",
    src: getPolandImage("pierogi", 900),
    alt: "Pierogi crudi fatti a mano su tagliere di legno",
    aspect: "wide",
  },
  {
    id: "9",
    src: getPolandImage("malborkCastle", 600),
    alt: "Castello di Malbork",
    aspect: "square",
  },
  {
    id: "10",
    src: getPolandImage("zakopaneWooden", 600),
    alt: "Zakopane — architettura in legno e montagne",
    aspect: "tall",
  },
  {
    id: "11",
    src: getPolandImage("poznanMarket", 900),
    alt: "Poznań — piazza del mercato rinascimentale",
    aspect: "wide",
  },
  {
    id: "12",
    src: getPolandImage("spaBukovina", 600),
    alt: "Termy Bukovina — spa con vista sulle Tatra",
    aspect: "square",
  },
  {
    id: "13",
    src: getPolandImage("krakowWawel", 600),
    alt: "Kraków — Castello di Wawel",
    aspect: "tall",
  },
  {
    id: "14",
    src: getPolandImage("tatraValley", 900),
    alt: "Panorama della valle delle Tatra",
    aspect: "wide",
  },
  {
    id: "15",
    src: getPolandImage("warsawLazienki", 600),
    alt: "Varsavia — Parco Łazienki",
    aspect: "square",
  },
  {
    id: "16",
    src: getPolandImage("oscypek", 600),
    alt: "Oscypek affumicato a fuso al mercato — formaggio di pecora delle Tatra",
    aspect: "tall",
  },
];
