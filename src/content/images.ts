/**
 * Curated Poland-only photography.
 * Every asset is location-verified (Unsplash, Poland-tagged).
 * Use `getPolandImage()` for consistent quality, format, and sizing.
 */

const BASE = "https://images.unsplash.com";

export function polandImage(
  photoId: string,
  width: number,
  quality = 85
): string {
  return `${BASE}/${photoId}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

/** Tiny warm blur placeholder for next/image */
export const IMAGE_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgEDBAMBAAAAAAAAAAAAAQIDAAQRBRIhMQYTQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEA/AJOk6fqF7qEdu9zLbxoCzuxwB9TWLX9Z1Kz0+3Se8uY4Yl6s7YH86z3T7i4u7mK3t7aa4kYZVVAyT9KpX9/qF1qN7Hd3MttFGC7sxwB9TWb1nVrPT7dJ7y5jhXqztgfzr/9k=";

export const POLAND_IMAGES = {
  hero: "photo-1636903364559-0dfc358abd94",
  krakowAerial: "photo-1540835237482-cb9ca281c01f",
  krakowRynek: "photo-1722504413792-b7ddaa94df95",
  krakowStMary: "photo-1757954699070-465653b34697",
  krakowWawel: "photo-1642370278197-cba15e400b3e",
  warsawSkyline: "photo-1519197924294-4ba991a11128",
  gdanskWaterfront: "photo-1568749402196-dc116bcfca04",
  gdanskHarbour: "photo-1590073242678-70ee3fc28e8e",
  wroclawMarket: "photo-1619985726413-812a90b9429f",
  poznanMarket: "photo-1706858587788-374fd249a9ca",
  zakopaneWooden: "photo-1592770397923-85e1612ef7af",
  zakopaneGiewont: "photo-1585297681097-97293f29475d",
  morskieOko: "photo-1626468391668-6780596a4190",
  tatraPanorama: "photo-1686871841750-685c6cc1a7e5",
  tatraValley: "photo-1671396325240-3bcddd5318b1",
  masuriaAerial: "photo-1719744491154-9b1de40d9e10",
  masuriaSailing: "photo-1707047583350-4750870da220",
  christmasKrakow: "photo-1672615086343-66afac1abe81",
  malborkCastle: "photo-1642370644507-931ac7cc637d",
  wawelCastle: "photo-1606992894456-799462dacd65",
  pierogi: "photo-1764831257619-24aa3930e02d",
  pierogiCooked: "photo-1662116663511-9d79d49da183",
  pierogiMaking: "photo-1766309498484-a781ddb7e74c",
  oscypek: "photo-1662116706660-b07e2bd83700",
  bigos: "photo-1697546307745-c05002aa1c1e",
  zurek: "photo-1738587678478-eb8f059e49f6",
  paczki: "photo-1612987923692-2e8d3d298f88",
  spaBukovina: "photo-1780541027382-cf422369bdaa",
  krakowOldTown: "photo-1699791915109-c227726d2457",
  warsawLazienki: "photo-1635076603029-14409920fb60",
  warsawOldTown: "photo-1648056862293-d93b3b037bfd",
  krakowNightlife: "photo-1605645163392-f845d2a4a869",
  wroclawCathedral: "photo-1532157345990-d3ab4df99902",
  bieszczadyPanorama: "photo-1616244013240-227ec9abfefb",
  sopotPier: "photo-1603495745308-c805c9f7021c",
  wieliczkaSaltMine: "photo-1689534383913-6d2ffc79797e",
  poznanCytadela: "photo-1702390563333-969c6b9fa566",
  poznanCathedral: "photo-1691183336308-fa8e5bbce957",
  poznanRogal: "photo-1509440159596-0249088772ff",
  gdanskSeafood: "photo-1544025162-d76694265947",
  wroclawCentennialHall: "photo-1578662996442-48f60103fc96",
} as const;

export type PolandImageKey = keyof typeof POLAND_IMAGES;

/** Italian alt text and subject notes for food & landmark keys */
export const IMAGE_METADATA: Partial<
  Record<PolandImageKey, { alt: string; subject: string; location?: string }>
> = {
  hero: {
    alt: "Kraków — Piazza del Mercato con la torre del municipio",
    subject: "Kraków Main Market Square aerial",
    location: "Kraków",
  },
  pierogi: {
    alt: "Pierogi crudi fatti a mano su tagliere di legno",
    subject: "Raw handmade pierogi",
  },
  pierogiCooked: {
    alt: "Pierogi serviti in piatto — cucina polacca tradizionale",
    subject: "Cooked pierogi plate",
    location: "Warsaw",
  },
  pierogiMaking: {
    alt: "Mani che preparano pierogi in cucina",
    subject: "Hands folding pierogi dough",
  },
  zurek: {
    alt: "Żurek — zuppa acida di segale in ciotola",
    subject: "Polish sour rye soup bowl",
    location: "Poland",
  },
  bigos: {
    alt: "Bigos — stufato di crauti e carne in padella",
    subject: "Hunter's stew in pan",
    location: "Poland",
  },
  oscypek: {
    alt: "Oscypek — formaggio affumicato delle Tatra",
    subject: "Traditional Polish mountain cheese",
    location: "Podhale",
  },
  paczki: {
    alt: "Pączki — dolci fritti polacchi",
    subject: "Polish pączki pastries",
    location: "Poland",
  },
  sopotPier: {
    alt: "Molo di Sopot — il più lungo molo di legno d'Europa",
    subject: "Sopot wooden pier",
    location: "Sopot",
  },
  bieszczadyPanorama: {
    alt: "Panorama dei monti Bieszczady al tramonto",
    subject: "Bieszczady mountains",
    location: "Bieszczady, Poland",
  },
  masuriaSailing: {
    alt: "Barca a vela sui laghi della Masuria",
    subject: "Sailboat on Masurian lakes",
    location: "Masuria",
  },
  spaBukovina: {
    alt: "Termy Bukovina — piscine termali con vista sulle Tatra",
    subject: "Bukovina thermal spa",
    location: "Bukowina Tatrzańska",
  },
  wieliczkaSaltMine: {
    alt: "Miniera di sale di Wieliczka — sala sotterranea con lampadario",
    subject: "Wieliczka salt mine chamber",
    location: "Wieliczka",
  },
  poznanCytadela: {
    alt: "Park Cytadela a Poznań — sentieri verdi su ex fortezza",
    subject: "Cytadela park Poznań",
    location: "Poznań",
  },
  poznanCathedral: {
    alt: "Cattedrale di Poznań su Ostrów Tumski",
    subject: "Poznań cathedral island",
    location: "Poznań",
  },
  poznanRogal: {
    alt: "Rogal świętomarciński — dolce tipico di Poznań",
    subject: "Poznań St. Martin croissant pastry",
    location: "Poznań",
  },
  gdanskSeafood: {
    alt: "Pesce affumicato del Baltico — specialità di Gdańsk",
    subject: "Baltic smoked fish platter",
    location: "Gdańsk",
  },
  wroclawCentennialHall: {
    alt: "Hala Stulecia a Wrocław — cupola modernista UNESCO",
    subject: "Centennial Hall Wrocław",
    location: "Wrocław",
  },
  warsawOldTown: {
    alt: "Città Vecchia di Varsavia — piazza e case colorate",
    subject: "Warsaw Old Town square",
    location: "Warsaw",
  },
  warsawLazienki: {
    alt: "Parco Łazienki a Varsavia — palazzo sull'acqua",
    subject: "Łazienki Palace on the Water",
    location: "Warsaw",
  },
  warsawSkyline: {
    alt: "Skyline di Varsavia con il Palazzo della Cultura",
    subject: "Warsaw skyline",
    location: "Warsaw",
  },
  gdanskWaterfront: {
    alt: "Case colorate sul fiume Motława a Gdańsk — Długi Targ",
    subject: "Gdańsk Motława waterfront",
    location: "Gdańsk",
  },
  gdanskHarbour: {
    alt: "Porto storico di Gdańsk con la gru medievale Żuraw",
    subject: "Gdańsk harbour crane",
    location: "Gdańsk",
  },
  wroclawMarket: {
    alt: "Piazza del Mercato di Wrocław illuminata di notte",
    subject: "Wrocław Market Square",
    location: "Wrocław",
  },
  wroclawCathedral: {
    alt: "Cattedrale di Wrocław su Ostrów Tumski",
    subject: "Wrocław Cathedral Island",
    location: "Wrocław",
  },
  poznanMarket: {
    alt: "Piazza del Mercato Vecchio di Poznań",
    subject: "Poznań Old Market Square",
    location: "Poznań",
  },
  krakowRynek: {
    alt: "Piazza del Mercato di Kraków con la Basilica di Santa Maria",
    subject: "Kraków Main Market Square",
    location: "Kraków",
  },
  malborkCastle: {
    alt: "Castello teutonico di Malbork",
    subject: "Malbork Castle",
    location: "Malbork",
  },
  christmasKrakow: {
    alt: "Mercatini di Natale a Kraków",
    subject: "Kraków Christmas market",
    location: "Kraków",
  },
  masuriaAerial: {
    alt: "Laghi della Masuria visti dall'alto",
    subject: "Masurian lakes aerial",
    location: "Masuria",
  },
  morskieOko: {
    alt: "Lago Morskie Oko nelle Tatra",
    subject: "Morskie Oko lake",
    location: "Tatra",
  },
  krakowNightlife: {
    alt: "Vita notturna nel centro di Kraków",
    subject: "Kraków nightlife",
    location: "Kraków",
  },
};

export function getImageAlt(key: PolandImageKey, fallback = "Polonia"): string {
  return IMAGE_METADATA[key]?.alt ?? fallback;
}

export function getPolandImage(
  key: PolandImageKey,
  width: number,
  quality = 85
): string {
  return polandImage(POLAND_IMAGES[key], width, quality);
}

export const CITY_IMAGES: Record<
  string,
  { key: PolandImageKey; alt: string }
> = {
  krakow: {
    key: "krakowRynek",
    alt: "Piazza del Mercato di Kraków con la Basilica di Santa Maria",
  },
  warsaw: {
    key: "warsawSkyline",
    alt: "Skyline di Varsavia con il Palazzo della Cultura e la Vistola",
  },
  gdansk: {
    key: "gdanskWaterfront",
    alt: "Case colorate sul fiume Motława a Gdańsk — Długi Targ",
  },
  wroclaw: {
    key: "wroclawMarket",
    alt: "Piazza del Mercato di Wrocław illuminata di notte",
  },
  poznan: {
    key: "poznanMarket",
    alt: "Piazza del Mercato Vecchio di Poznań — case mercantili rinascimentali",
  },
  zakopane: {
    key: "zakopaneGiewont",
    alt: "Monte Giewont e le Tatra viste da Zakopane",
  },
};

export const DISCOVERY_STORY_IMAGE_KEYS: PolandImageKey[] = [
  "krakowAerial",
  "warsawSkyline",
  "gdanskHarbour",
  "masuriaAerial",
  "morskieOko",
  "christmasKrakow",
  "pierogi",
  "spaBukovina",
  "krakowOldTown",
  "tatraValley",
];

export const HOTEL_IMAGE_KEYS: Record<string, PolandImageKey> = {
  krakow: "krakowWawel",
  warsaw: "warsawLazienki",
  gdansk: "gdanskWaterfront",
  wroclaw: "wroclawMarket",
  poznan: "poznanMarket",
  zakopane: "zakopaneGiewont",
};
