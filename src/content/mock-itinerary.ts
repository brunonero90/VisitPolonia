import type { TripFormState } from "@/content/trip-options";
import {
  CITY_IMAGES,
  HOTEL_IMAGE_KEYS,
  getPolandImage,
  type PolandImageKey,
} from "@/content/images";

export interface ItineraryDay {
  day: number;
  city: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface HotelSuggestion {
  id: string;
  name: string;
  city: string;
  stars: number;
  pricePerNight: string;
  description: string;
  image: string;
}

export interface AirportSuggestion {
  airport: string;
  city: string;
  price: string;
  duration: string;
}

export interface BudgetBreakdown {
  flights: string;
  hotels: string;
  food: string;
  activities: string;
  total: string;
}

export interface GeneratedItinerary {
  title: string;
  summary: string;
  cities: string[];
  primaryDestinationSlug: string;
  duration: number;
  bestSeason: string;
  budget: BudgetBreakdown;
  airports: AirportSuggestion[];
  days: ItineraryDay[];
  hotels: HotelSuggestion[];
  foodRecommendations: string[];
  thingsToAvoid: string[];
}

interface CityPlan {
  name: string;
  slug: string;
  days: number;
  image: string;
}

function cityPlanImage(slug: string): string {
  const key = CITY_IMAGES[slug]?.key ?? "krakowRynek";
  return getPolandImage(key, 800);
}

function makeCity(name: string, slug: string, days: number): CityPlan {
  return { name, slug, days, image: cityPlanImage(slug) };
}

/** Selects cities and day allocation based on form preferences */
function selectCities(form: TripFormState): CityPlan[] {
  const duration = parseInt(form.duration, 10);
  const interests = form.interests;
  const prompt = form.prompt.toLowerCase();

  const wantsChristmas =
    interests.includes("christmas") ||
    prompt.includes("natale") ||
    prompt.includes("mercatin");
  const wantsNature =
    interests.includes("nature") ||
    prompt.includes("natura") ||
    prompt.includes("montagn");
  const wantsRomantic =
    interests.includes("romantic") ||
    prompt.includes("romantic") ||
    prompt.includes("coppia");
  const wantsFamily =
    interests.includes("family") ||
    form.children > 0 ||
    prompt.includes("bambin") ||
    prompt.includes("famiglia");

  if (wantsChristmas) {
    return [
      makeCity("Cracovia", "krakow", Math.ceil(duration * 0.5)),
      makeCity("Wrocław", "wroclaw", Math.floor(duration * 0.35)),
      makeCity(
        "Varsavia",
        "warsaw",
        Math.max(1, duration - Math.ceil(duration * 0.5) - Math.floor(duration * 0.35))
      ),
    ].filter((c) => c.days > 0);
  }

  if (wantsNature && wantsFamily) {
    return [
      makeCity("Cracovia", "krakow", Math.ceil(duration * 0.45)),
      makeCity("Zakopane", "zakopane", Math.ceil(duration * 0.35)),
      makeCity(
        "Varsavia",
        "warsaw",
        Math.max(1, duration - Math.ceil(duration * 0.45) - Math.ceil(duration * 0.35))
      ),
    ].filter((c) => c.days > 0);
  }

  if (wantsRomantic) {
    return [
      makeCity("Cracovia", "krakow", Math.ceil(duration * 0.55)),
      makeCity("Zakopane", "zakopane", Math.max(1, duration - Math.ceil(duration * 0.55))),
    ];
  }

  if (wantsNature) {
    return [
      makeCity("Zakopane", "zakopane", Math.ceil(duration * 0.4)),
      makeCity("Cracovia", "krakow", Math.ceil(duration * 0.35)),
      makeCity(
        "Gdańsk",
        "gdansk",
        Math.max(1, duration - Math.ceil(duration * 0.4) - Math.ceil(duration * 0.35))
      ),
    ].filter((c) => c.days > 0);
  }

  return [
    makeCity("Cracovia", "krakow", Math.ceil(duration * 0.4)),
    makeCity("Zakopane", "zakopane", Math.ceil(duration * 0.3)),
    makeCity(
      "Varsavia",
      "warsaw",
      Math.max(1, duration - Math.ceil(duration * 0.4) - Math.ceil(duration * 0.3))
    ),
  ].filter((c) => c.days > 0);
}

const dayTemplates: Record<string, { title: string; description: string; highlights: string[] }[]> = {
  Cracovia: [
    { title: "Cuore medievale", description: "Esplora la Rynek Główny, il castello di Wawel e le viuzze di Kazimierz al tramonto.", highlights: ["Piazza del Mercato", "Castello di Wawel", "Quartiere ebraico"] },
    { title: "Cultura e sapori", description: "Miniera di sale di Wieliczka o musei, poi pierogi in un locale tradizionale.", highlights: ["Wieliczka", "Museo di Schindler", "Cena con pierogi"] },
    { title: "Giornata libera", description: "Shopping su Floriańska, caffè storici e passeggiata lungo la Vistola.", highlights: ["Via Floriańska", "Fiume Vistola", "Mercato Kleparz"] },
  ],
  Zakopane: [
    { title: "Montagne Tatra", description: "Funivia sul Kasprowy Wierch o trekking leggero verso Morskie Oko.", highlights: ["Kasprowy Wierch", "Krupówki", "Oscypek al mercato"] },
    { title: "Natura e relax", description: "Terme di Zakopane e passeggiata tra le case in legno dello stile goralski.", highlights: ["Terme Bukovina", "Willa Koliba", "Panorama Tatra"] },
  ],
  Varsavia: [
    { title: "Città moderna", description: "Palazzo della Cultura, Łazienki Park e il quartiere Praga creativo.", highlights: ["PKiN", "Parco Łazienki", "Praga"] },
    { title: "Storia e arte", description: "Museo POLIN, Città Vecchia ricostruita e rooftop bar al tramonto.", highlights: ["POLIN", "Città Vecchia", "Vista panoramica"] },
  ],
  Wrocław: [
    { title: "Città dei gnomi", description: "Caccia ai gnomi, Ostrów Tumski e mercatini se in stagione.", highlights: ["Gnomi di Wrocław", "Cattedrale", "Mercatino"] },
  ],
  Gdańsk: [
    { title: "Perla del Baltico", description: "Długi Targ, molo e gita a Sopot per un pomeriggio al mare.", highlights: ["Długi Targ", "Sopot", "Westerplatte"] },
  ],
};

function buildDays(cities: CityPlan[]): ItineraryDay[] {
  const days: ItineraryDay[] = [];
  let dayNum = 1;

  for (const city of cities) {
    const templates = dayTemplates[city.name] ?? dayTemplates["Cracovia"];
    for (let i = 0; i < city.days; i++) {
      const tpl = templates[i % templates.length];
      days.push({
        day: dayNum++,
        city: city.name,
        title: tpl.title,
        description: tpl.description,
        highlights: tpl.highlights,
        image: city.image,
      });
    }
  }

  return days;
}

function estimateBudget(form: TripFormState, duration: number): BudgetBreakdown {
  const people = form.adults + form.children;
  const budgetCap = form.budget === "unlimited" ? 3000 : parseInt(form.budget, 10);
  const perPerson = Math.min(budgetCap / people, 450);

  const flights = Math.round(perPerson * 0.35 * people);
  const hotels = Math.round(perPerson * 0.4 * people * (duration / 7));
  const food = Math.round(perPerson * 0.15 * people * (duration / 7));
  const activities = Math.round(perPerson * 0.1 * people * (duration / 7));
  const total = flights + hotels + food + activities;

  return {
    flights: `€${flights}`,
    hotels: `€${hotels}`,
    food: `€${food}`,
    activities: `€${activities}`,
    total: `€${total.toLocaleString("it-IT")}`,
  };
}

const LUXURY_HOTELS: Record<string, { name: string; description: string }> = {
  krakow: {
    name: "Hotel Stary",
    description:
      "Boutique di lusso nel cuore di Kazimierz, con spa sotterranea e vista sulla Vistola.",
  },
  warsaw: {
    name: "Raffles Europejski",
    description:
      "Legendario hotel cinque stelle sulla via più elegante di Varsavia, riaperto dopo restauro impeccabile.",
  },
  gdansk: {
    name: "Hotel Gdańsk Boutique",
    description:
      "Palazzo storico sul Motława, suite con vista sul porto e ristorante gourmet.",
  },
  wroclaw: {
    name: "Hotel Monopol",
    description:
      "Eleganza art déco nel centro di Wrocław, a pochi passi dalla Piazza del Mercato.",
  },
  poznan: {
    name: "Hotel Blow Up Hall 5050",
    description:
      "Design hotel in un'ex fabbrica nel cuore creativo di Poznań.",
  },
  zakopane: {
    name: "Aries Hotel & Spa Zakopane",
    description:
      "Resort con spa panoramica sulle Tatra e architettura montana raffinata.",
  },
};

function buildHotels(cities: CityPlan[], style: string): HotelSuggestion[] {
  const luxury = style === "luxury";
  return cities.map((city) => {
    const hotelMeta = LUXURY_HOTELS[city.slug];
    const imageKey = HOTEL_IMAGE_KEYS[city.slug] ?? "krakowWawel";
    return {
      id: `hotel-${city.slug}`,
      name: hotelMeta?.name ?? `Hotel ${city.name}`,
      city: city.name,
      stars: luxury ? 5 : 4,
      pricePerNight: luxury ? "€120–€180" : "€65–€95",
      description:
        hotelMeta?.description ??
        `Posizione centrale a ${city.name}, colazione inclusa e ottimo rapporto qualità-prezzo.`,
      image: getPolandImage(imageKey as PolandImageKey, 800),
    };
  });
}

/** Mock itinerary generator — no API, rules-based on user input */
export function generateMockItinerary(form: TripFormState): GeneratedItinerary {
  const duration = parseInt(form.duration, 10);
  const cities = selectCities(form);
  const cityNames = cities.map((c) => c.name);
  const days = buildDays(cities);

  const title = `${duration} giorni tra ${cityNames.join(", ")}`;

  const travellerLabel =
    form.children > 0
      ? `una famiglia di ${form.adults + form.children} persone`
      : form.adults === 1
        ? "un viaggiatore solitario"
        : form.adults === 2
          ? "una coppia"
          : `un gruppo di ${form.adults} persone`;

  const summary = `Un itinerario pensato per ${travellerLabel}, con ritmo ${
    form.travelStyle === "relaxed" ? "rilassato" : form.travelStyle === "active" ? "dinamico" : "equilibrato"
  }. ${cityNames.length} destinazioni, ${days.length} giorni di esperienze autentiche in Polonia.`;

  const seasonMap: Record<string, string> = {
    spring: "Primavera — fioriture e temperature miti",
    summer: "Estate — giornate lunghe e festival",
    autumn: "Autunno — colori e meno folla",
    winter: "Inverno — mercatini e atmosfera magica",
    flexible: "Aprile–ottobre o dicembre per i mercatini",
  };

  return {
    title,
    summary,
    cities: cityNames,
    primaryDestinationSlug: cities[0]?.slug ?? "krakow",
    duration,
    bestSeason: seasonMap[form.datePreference] ?? seasonMap.flexible,
    budget: estimateBudget(form, duration),
    airports: [
      { airport: "Milano Malpensa → Cracovia", city: "Kraków", price: "da €49", duration: "1h 45m" },
      { airport: "Roma Fiumicino → Varsavia", city: "Varsavia", price: "da €55", duration: "2h 10m" },
      { airport: "Bologna → Cracovia", city: "Kraków", price: "da €42", duration: "1h 35m" },
    ],
    days,
    hotels: buildHotels(cities, form.travelStyle),
    foodRecommendations: [
      "Pierogi ripieni di formaggio e patate al Pod Aniołami (Cracovia)",
      "Żurek in brodo di pane — zuppa acida tipica, perfetta in inverno",
      "Oscypek con marmellata di mirtilli a Zakopane",
      "Zapiekanka notturna in Kazimierz — street food imperdibile",
      "Bigos nel ristorante Chłopskie Jadło — ricetta della nonna polacca",
    ],
    thingsToAvoid: [
      "Cambiare valuta in aeroporto — usa bancomat in città per tassi migliori",
      "Taxi non ufficiali fuori dagli aeroporti — usa Bolt o Uber",
      "Prenotare Wieliczka all'ultimo minuto in alta stagione",
      "Ignorare il clima montano a Zakopane — porta strati anche in estate",
      "Mangiare solo in zone turistiche — i migliori locali sono un paio di vicoli più in là",
    ],
  };
}
