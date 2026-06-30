import type { PolandImageKey } from "@/content/images";

export interface GuideReason {
  title: string;
  description: string;
}

export interface GuideAttraction {
  name: string;
  description: string;
  imageKey: PolandImageKey;
}

export interface GuideItinerary {
  label: string;
  title: string;
  steps: string[];
}

export interface GuideDish {
  name: string;
  description: string;
}

export interface GuideNeighborhood {
  name: string;
  description: string;
  vibe: string;
}

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface DestinationGuide {
  slug: string;
  cityName: string;
  flightHubLabel: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    title: string;
    subtitle: string;
    imageKey: PolandImageKey;
    imageAlt: string;
    bestFor: string[];
  };
  quickFacts: {
    bestSeason: string;
    idealDuration: string;
    airport: string;
    airportNote?: string;
    weekendBudget: string;
    flightDistance: string;
    goodFor: {
      families: boolean;
      couples: boolean;
      food: boolean;
      nature: boolean;
    };
  };
  whyVisit: GuideReason[];
  attractions: GuideAttraction[];
  itineraries: GuideItinerary[];
  food: GuideDish[];
  foodImageKey: PolandImageKey;
  neighborhoods: GuideNeighborhood[];
  practicalTips: {
    airportTransfer: string;
    payment: string;
    language: string;
    safety: string;
    weather: string;
    transport: string;
  };
  costs: {
    hotel: string;
    food: string;
    transport: string;
    attractions: string;
    total: string;
    note: string;
  };
  faq: GuideFaqItem[];
  relatedExperiences: string[];
  relatedDestinations: string[];
}

export function buildTripDesignerUrlFromGuide(guide: DestinationGuide): string {
  const prompt = `Vorrei un itinerario di ${guide.quickFacts.idealDuration.toLowerCase()} a ${guide.cityName}, Polonia. Interessi: cultura, cibo locale e esperienze autentiche.`;
  return `/trip-designer?prompt=${encodeURIComponent(prompt)}`;
}

const COST_NOTE =
  "Stime indicative per coppia, escluso volo A/R dall'Italia. Hotel 3–4 stelle in centro o zona consigliata.";

const KRAKOW_GUIDE: DestinationGuide = {
  slug: "krakow",
  cityName: "Kraków",
  flightHubLabel: "Cracovia",
  metaTitle: "Kraków: guida di viaggio per italiani",
  metaDescription:
    "Scopri Kraków: cosa vedere, dove dormire, quanto costa e come arrivare dall'Italia. La perla medievale della Polonia a due ore di volo.",
  hero: {
    title: "Kraków — dove il Medioevo incontra la vita notturna",
    subtitle:
      "Piazza del Mercato, Wawel, Kazimierz: una città che ti abbraccia al primo passo e non ti lascia più andare.",
    imageKey: "krakowRynek",
    imageAlt: "Piazza del Mercato di Kraków con la Basilica di Santa Maria",
    bestFor: ["Weekend romantico", "Storia e cultura", "Food trip", "Prima volta in Polonia"],
  },
  quickFacts: {
    bestSeason: "Aprile–ottobre; dicembre per i mercatini",
    idealDuration: "2–4 giorni",
    airport: "KRK — J. Paul II Balice",
    weekendBudget: "€180–320 a coppia (senza volo)",
    flightDistance: "1h 35m–2h 15m da Milano/Roma",
    goodFor: { families: true, couples: true, food: true, nature: false },
  },
  whyVisit: [
    {
      title: "Il centro storico più bello d'Europa centrale",
      description:
        "La Rynek Główny è una delle piazze medievali più grandi del continente. L'atmosfera serale, con la torre di Santa Maria e le terrazze illuminate, ha un fascino che molti paragonano a Praga — ma più intima e accessibile.",
    },
    {
      title: "Storia viva, non da museo",
      description:
        "Dal castello di Wawel al quartiere ebraico di Kazimierz, ogni angolo racconta secoli di cultura polacca. Camminare qui è come sfogliare un libro a cielo aperto.",
    },
    {
      title: "Cucina che sorprende gli italiani",
      description:
        "Pierogi fatti a mano, zuppe di segale, zapiekanka notturna in Kazimierz: qualità alta e conto spesso sotto i €15 a persona.",
    },
    {
      title: "Vicina a esperienze uniche",
      description:
        "La miniera di sale di Wieliczka (UNESCO) e il campo di Auschwitz-Birkenau sono gite in giornata organizzabili con facilità — con il rispetto che meritano.",
    },
    {
      title: "Prezzi che invitano a restare",
      description:
        "Hotel centrali, ristoranti curati e musei costano una frazione delle capitali occidentali. Un weekend di qualità senza svuotare il portafoglio.",
    },
  ],
  attractions: [
    {
      name: "Rynek Główny",
      description: "Cuore pulsante della città: mercato tessile, torre del municipio e caffè con vista sulla piazza.",
      imageKey: "krakowRynek",
    },
    {
      name: "Basilica di Santa Maria",
      description: "La tromba del guardiano che suona ogni ora è un rito che non stanca mai. Interni gotici straordinari.",
      imageKey: "krakowStMary",
    },
    {
      name: "Castello di Wawel",
      description: "Residenza dei re polacchi sulle rive della Vistola. Cattedrale, cortili e vista panoramica.",
      imageKey: "krakowWawel",
    },
    {
      name: "Kazimierz",
      description: "Ex quartiere ebraico: sinagoghe, street art, locali jazz e la migliore scena gastronomica alternativa.",
      imageKey: "krakowOldTown",
    },
    {
      name: "Miniera di Wieliczka",
      description: "A 20 minuti dalla città: sale sotterranee scolpite, cappella di sale e temperatura costante di 14°C.",
      imageKey: "wieliczkaSaltMine",
    },
    {
      name: "Barbakan e mura",
      description: "Fortificazioni gotiche a nord del centro. Perfette per una passeggiata al tramonto.",
      imageKey: "krakowAerial",
    },
    {
      name: "Mercatini di Natale",
      description: "Da fine novembre: uno dei mercatini più amati d'Europa, con vin brulé e artigianato locale.",
      imageKey: "christmasKrakow",
    },
    {
      name: "Vita notturna",
      description: "Dai pub di Kazimierz ai cocktail bar del centro: Kraków è giovane, sicura e sempre in movimento.",
      imageKey: "krakowNightlife",
    },
  ],
  itineraries: [
    {
      label: "24 ore",
      title: "Kraków essenziale",
      steps: [
        "Mattina: Rynek, Santa Maria e Sukiennice (mercato coperto)",
        "Pranzo: pierogi in un milk bar tradizionale",
        "Pomeriggio: Wawel e passeggiata lungo la Vistola",
        "Sera: Kazimierz a cena, poi drink in un locale jazz",
      ],
    },
    {
      label: "48 ore",
      title: "Storia e sapori",
      steps: [
        "Giorno 1: centro storico completo + tramonto dal Barbakan",
        "Giorno 2 mattina: Kazimierz e sinagoghe",
        "Giorno 2 pomeriggio: Wieliczka o museo di Schindler",
        "Sera: zapiekanka in Plac Nowy",
      ],
    },
    {
      label: "3 giorni",
      title: "Immersione totale",
      steps: [
        "Giorni 1–2: itinerario 48 ore",
        "Giorno 3: gita ad Auschwitz-Birkenau (prenota in anticipo) o Nowa Huta",
        "Alternativa: escursione nelle Tatra da Zakopane (2h in auto)",
        "Ultima cena: ristorante fine dining polacco in centro",
      ],
    },
  ],
  food: [
    {
      name: "Pierogi",
      description: "Ravioli ripieni di carne, formaggio, patate o frutti di bosco. Ordina almeno due varietà.",
    },
    {
      name: "Żurek",
      description: "Zuppa acida di segale con salsiccia e uovo — comfort food perfetto nelle mezze stagioni.",
    },
    {
      name: "Zapiekanka",
      description: "Panino aperto gratinato, specialità notturna di Kazimierz. Ideale dopo mezzanotte.",
    },
    {
      name: "Obwarzanek",
      description: "Ciambella salata venduta per strada — snack da €1, simbolo della città.",
    },
  ],
  foodImageKey: "pierogi",
  neighborhoods: [
    {
      name: "Stare Miasto",
      vibe: "Cuore storico",
      description:
        "Dormire qui significa uscire dalla porta e trovarsi in piazza. Ideale per la prima visita; prezzi leggermente più alti ma massima comodità.",
    },
    {
      name: "Kazimierz",
      vibe: "Bohemien e gastronomico",
      description:
        "Atmosfera più autentica e meno turistica. Ottimo per coppie e amanti del cibo. Vicino al centro a piedi.",
    },
    {
      name: "Kleparz",
      vibe: "Locale e conveniente",
      description:
        "Quartiere residenziale a nord con mercato coperto e trattorie frequentate dai krakowiani. Buon rapporto qualità-prezzo.",
    },
  ],
  practicalTips: {
    airportTransfer:
      "Treno SKA dall'aeroporto a Kraków Główny in circa 20 minuti (circa 12 PLN). Taxi ufficiale: 80–100 PLN fino al centro.",
    payment:
      "Carte accettate quasi ovunque. Tieni qualche banconota PLN per mercatini e piccoli locali.",
    language:
      "L'inglese è diffuso tra giovani e nel turismo. Qualche parola in polacco (dzień dobry, dziękuję) è sempre apprezzata.",
    safety:
      "Kraków è molto sicura. Attenzione ai pickpocket in piazza nelle ore di punta, come in ogni centro storico europeo.",
    weather:
      "Inverni freddi (-5°C), estati miti (20–25°C). Porta strati in autunno e primavera.",
    transport:
      "Il centro si visita a piedi. Tram e bus efficienti; biglietto singolo circa 4 PLN. App Jakdojade per orari.",
  },
  costs: {
    hotel: "€90–160",
    food: "€50–90",
    transport: "€15–25",
    attractions: "€30–50",
    total: "€185–325",
    note: COST_NOTE,
  },
  faq: [
    {
      question: "Quanti giorni servono per visitare Kraków?",
      answer:
        "Un weekend (2–3 giorni) copre il centro storico, Wawel e Kazimierz. Con 4 giorni puoi aggiungere Wieliczka e una gita fuori città.",
    },
    {
      question: "Quanto costa un volo dall'Italia a Kraków?",
      answer:
        "Le tariffe low-cost partono spesso da €29–49 se prenoti con anticipo e viaggi in bassa stagione. Da Milano e Roma i collegamenti diretti sono frequenti.",
    },
    {
      question: "Kraków è sicura per le donne che viaggiano sole?",
      answer:
        "Sì, è considerata una delle città più sicure d'Europa per i viaggiatori solitari. Il centro è illuminato e frequentato fino a tarda notte.",
    },
    {
      question: "Conviene visitare Auschwitz durante il soggiorno?",
      answer:
        "Sì, ma prenota online con settimane di anticipo. La visita richiede un'intera mattinata e un approccio rispettoso. Molti tour partono da Kraków.",
    },
    {
      question: "Quando andare ai mercatini di Natale?",
      answer:
        "Di solito da fine novembre a 26 dicembre. I weekend di dicembre sono affollati: prenota hotel e voli con largo anticipo.",
    },
    {
      question: "Serve il visto per gli italiani?",
      answer:
        "No. Con passaporto o carta d'identità valida puoi restare fino a 90 giorni nell'area Schengen, Polonia inclusa.",
    },
    {
      question: "La carta di credito italiana funziona?",
      answer:
        "Sì, Visa e Mastercard sono accettate ovunque. Per mercati e tracciati piccoli conviene avere złoty polacchi (PLN).",
    },
    {
      question: "Kraków o Varsavia per un primo viaggio?",
      answer:
        "Kraków è più romantica e compatta, ideale per un primo assaggio della Polonia. Varsavia offre più musei moderni e una scena urbana cosmopolita.",
    },
  ],
  relatedExperiences: ["christmas-markets", "castles", "traditional-food", "nightlife"],
  relatedDestinations: ["warsaw", "zakopane", "wroclaw"],
};

const WARSAW_GUIDE: DestinationGuide = {
  slug: "warsaw",
  cityName: "Varsavia",
  flightHubLabel: "Varsavia",
  metaTitle: "Varsavia: guida di viaggio per italiani",
  metaDescription:
    "Guida completa a Varsavia: Palazzo della Cultura, città vecchia ricostruita, musei e vita notturna. Voli economici dall'Italia.",
  hero: {
    title: "Varsavia — la capitale che ha risorto dalle ceneri",
    subtitle:
      "Una metropoli audace dove grattacieli di vetro convivono con un centro storico UNESCO ricostruito pietra su pietra.",
    imageKey: "warsawSkyline",
    imageAlt: "Skyline di Varsavia con il Palazzo della Cultura",
    bestFor: ["Musei e storia", "City break urbano", "Vita notturna", "Architettura"],
  },
  quickFacts: {
    bestSeason: "Maggio–settembre",
    idealDuration: "2–3 giorni",
    airport: "WAW — Chopin (centrale) / WMI — Modlin",
    airportNote: "Verifica sempre quale aeroporto atterri: Modlin è più lontano",
    weekendBudget: "€200–350 a coppia (senza volo)",
    flightDistance: "1h 50m–2h 20m da Milano/Roma",
    goodFor: { families: true, couples: true, food: true, nature: true },
  },
  whyVisit: [
    {
      title: "Storia del Novecento a portata di mano",
      description:
        "Il Museo POLIN, il Museo dell'Insurrezione e la Città Vecchia ricostruita raccontano una nazione che ha saputo rinascere.",
    },
    {
      title: "Architettura che non ti aspetti",
      description:
        "Dal brutalismo del Palazzo della Cultura ai grattacieli di Varsovia, passando per Praga creativa: contrasti fotogenici a ogni angolo.",
    },
    {
      title: "Parchi reali nel cuore della città",
      description:
        "Łazienki e Wilanów offrono palazzi sull'acqua, pavoni e concerti all'aperto d'estate — un lusso accessibile.",
    },
    {
      title: "Scena gastronomica in crescita",
      description:
        "Ristoranti che reinterpretano la tradizione polacca con creatività. Il quartiere Praga è il nuovo epicentro food.",
    },
    {
      title: "Hub perfetto per esplorare il paese",
      description:
        "Treni veloci verso Gdańsk, Kraków e Wrocław. Varsavia funziona anche come base per itinerari più lunghi.",
    },
  ],
  attractions: [
    { name: "Città Vecchia (Stare Miasto)", description: "Ricostruzione post-bellica fedele all'originale. Piazza del mercato e mura colorate.", imageKey: "warsawOldTown" },
    { name: "Palazzo della Cultura", description: "Simbolo sovietico trasformato in terrazza panoramica, cinema e musei.", imageKey: "warsawPalaceOfCulture" },
    { name: "Łazienki Park", description: "Palazzo sull'acqua, giardini formali e concerti di Chopin gratuite d'estate.", imageKey: "warsawLazienki" },
    { name: "Museo POLIN", description: "Storia millenaria degli ebrei polacchi in un edificio d'architettura premiata.", imageKey: "warsawPolin" },
    { name: "Praga", description: "Riva destra della Vistola: street art, mercati vintage e locali alternativi.", imageKey: "warsawPraga" },
    { name: "Museo dell'Insurrezione", description: "Racconto immersivo dell'insurrezione del 1944. Impattante e ben organizzato.", imageKey: "warsawUprisingMuseum" },
    { name: "Royal Route", description: "Viale cerimoniale che collega le residenze reali: passeggiata elegante di un'ora.", imageKey: "warsawRoyalRoute" },
    { name: "Vista notturna sul fiume", description: "Il ponte Śląsko-Dąbrowski al tramonto offre una skyline tra le più suggestive d'Europa.", imageKey: "warsawRiverNight" },
  ],
  itineraries: [
    {
      label: "24 ore",
      title: "Varsavia classica",
      steps: [
        "Mattina: Città Vecchia e Barbakan",
        "Pranzo: pierogi nel mercato coperto Hala Koszyki",
        "Pomeriggio: Palazzo della Cultura (terrazza panoramica)",
        "Sera: Łazienki al tramonto o rooftop bar",
      ],
    },
    {
      label: "48 ore",
      title: "Storia e quartieri",
      steps: [
        "Giorno 1: centro storico + Royal Route",
        "Giorno 2 mattina: Museo POLIN",
        "Giorno 2 pomeriggio: Praga a piedi",
        "Sera: cena in un ristorante stellato o bistro moderno",
      ],
    },
    {
      label: "3 giorni",
      title: "Capitale a fondo",
      steps: [
        "Giorni 1–2: itinerario 48 ore",
        "Giorno 3: Museo dell'Insurrezione + Wilanów",
        "Alternativa: gita a Żelazowa Wola (casa natale di Chopin)",
        "Ultima sera: concerto o spettacolo al Teatro Wielki",
      ],
    },
  ],
  food: [
    { name: "Zupa pomidorowa", description: "Zuppa di pomodoro con riso o pasta — comfort food diffuso." },
    { name: "Żurek", description: "Zuppa acida di segale con salsiccia e uovo — tipica dei milk bar." },
    { name: "Kotlet schabowy", description: "Cotoletta di maiale panata, spesso paragonata alla milanese." },
    { name: "Flaki", description: "Trippa in brodo speziato — per palati avventurosi, tipica dei milk bar." },
    { name: "Pączki", description: "Krapfen polacchi ripieni, da provare nelle pasticcerie storiche." },
  ],
  foodImageKey: "zurek",
  neighborhoods: [
    { name: "Śródmieście", vibe: "Centro e business", description: "Cuore della città con hotel internazionali, shopping e accesso immediato alla Città Vecchia." },
    { name: "Mokotów", vibe: "Residenziale chic", description: "Quartiere verde con caffè di qualità. Ben collegato in metro, più tranquillo di sera." },
    { name: "Praga", vibe: "Alternativo", description: "Atmosfera bohémien sulla riva destra. Ottimo per chi cerca locali autentici e prezzi più bassi." },
  ],
  practicalTips: {
    airportTransfer: "Dall'aeroporto Chopin: treno S2/S3 fino al centro in 25 min. Da Modlin: navetta Flixbus circa 40 min (prenota in anticipo).",
    payment: "Contactless ovunque. Apple Pay e Google Pay funzionano bene.",
    language: "Inglese diffuso nel centro. Meno nelle periferie.",
    safety: "Sicura nelle zone turistiche. Evita vicoli isolati a Praga di notte.",
    weather: "Inverno rigido con neve possibile. Estate piacevole, occasionali temporali.",
    transport: "Metro, tram e bus integrati. Biglietto 75 min circa 4,40 PLN. App Moovit o Jakdojade.",
  },
  costs: {
    hotel: "€100–180",
    food: "€55–100",
    transport: "€20–30",
    attractions: "€35–60",
    total: "€210–370",
    note: COST_NOTE,
  },
  faq: [
    { question: "Varsavia è bella o solo funzionale?", answer: "È entrambe le cose. Il centro storico è affascinante, i parchi sontuosi e la scena creativa in crescita. Dà il meglio se la visiti con curiosità storica." },
    { question: "Chopin o Modlin: quale aeroporto scegliere?", answer: "Chopin (WAW) è in città e più comodo. Modlin (WMI) è usato dai low-cost ma richiede navetta aggiuntiva — calcola tempo e costo totale." },
    { question: "Quanto costa la metro?", answer: "Un biglietto da 20 minuti costa circa 3,40 PLN; quello da 75 minuti circa 4,40 PLN. I pacchetti da 24h sono convenienti per turisti." },
    { question: "Cosa vedere oltre il centro?", answer: "Praga, Łazienki, POLIN e Wilanów. Con un giorno in più considera il palazzo di Łazienki e il quartiere Żoliborz." },
    { question: "Varsavia con bambini: cosa fare?", answer: "Łazienki con pavioni, Museo della Scienza di Copernico, parco acquatico e zoo. La città è family-friendly." },
    { question: "Meglio Kraków o Varsavia?", answer: "Kraków per romanticismo medievale; Varsavia per musei del Novecento e vita metropolitana. In una settimana puoi fare entrambe con un treno veloce." },
    { question: "Serve prenotare i musei?", answer: "POLIN e Museo dell'Insurrezione: sì in alta stagione. La Città Vecchia si visita liberamente." },
    { question: "Quando conviene volare a Varsavia?", answer: "Febbraio, marzo e novembre offrono tariffe più basse. Maggio e settembre un ottimo equilibrio clima-prezzo." },
  ],
  relatedExperiences: ["museums", "nightlife", "traditional-food"],
  relatedDestinations: ["krakow", "gdansk", "poznan"],
};

const GDANSK_GUIDE: DestinationGuide = {
  slug: "gdansk",
  cityName: "Gdańsk",
  flightHubLabel: "Danzica",
  metaTitle: "Gdańsk: guida di viaggio per italiani",
  metaDescription:
    "Gdańsk, Sopot e il Baltico: case colorate, storia marinara e spiagge. Guida completa con voli dall'Italia e itinerari.",
  hero: {
    title: "Gdańsk — il fascino nordico della Polonia",
    subtitle:
      "Case colorate sul porto, brezza baltica e una storia che ha cambiato l'Europa. Poi Sopot e la spiaggia a 15 minuti.",
    imageKey: "gdanskWaterfront",
    imageAlt: "Case colorate sul fiume Motława a Gdańsk",
    bestFor: ["Mare e città", "Storia", "Estate", "Fotografia"],
  },
  quickFacts: {
    bestSeason: "Giugno–agosto per il mare; maggio e settembre per la città",
    idealDuration: "2–4 giorni",
    airport: "GDN — Lech Wałęsa",
    weekendBudget: "€170–300 a coppia (senza volo)",
    flightDistance: "1h 50m–2h 30m da Milano/Roma",
    goodFor: { families: true, couples: true, food: true, nature: true },
  },
  whyVisit: [
    { title: "Il mercato sul Motława", description: "Długi Targ e Motława: facciate colorate riflesse nell'acqua. Una delle scene più fotografate del paese." },
    { title: "Storia della Solidarność", description: "Qui è nata la rivoluzione dei cantieri navali che portò alla caduta del comunismo. Il Centro Europeo della Solidarietà è imperdibile." },
    { title: "Mare a un quarto d'ora", description: "Sopot con la sua passerella più lunga d'Europa e spiagge sabbiose. Perfetto per combinare cultura e relax." },
    { title: "Gastronomia baltica", description: "Pesce affumicato, zuppa di pesce e birre artigianali. Sapori diversi dal resto della Polonia." },
    { title: "Meno turistica di Kraków", description: "Flusso turistico più distribuito. Prezzi contenuti e atmosfera rilassata, soprattutto a giugno e settembre." },
  ],
  attractions: [
    { name: "Długi Targ", description: "Via principale con case dei mercanti, fontana di Nettuno e municipio rinascimentale.", imageKey: "gdanskDlugiTarg" },
    { name: "Żuraw", description: "Gru medievale sul fiume — simbolo del porto storico.", imageKey: "gdanskHarbour" },
    { name: "Centro Solidarność", description: "Museo interattivo nei cantieri: storia della libertà in Europa.", imageKey: "gdanskSolidarity" },
    { name: "Sopot", description: "Località balneare con molo, spiagge e vita notturna estiva.", imageKey: "sopotPier" },
    { name: "Westerplatte", description: "Luogo della prima battaglia del 1939. Memoriale sul mare.", imageKey: "gdanskWesterplatte" },
    { name: "Oliwa", description: "Cattedrale barocca con organo che suona concerti quotidiani.", imageKey: "gdanskOliwa" },
    { name: "Museo della Seconda Guerra", description: "Uno dei musei più grandi d'Europa dedicati al conflitto mondiale.", imageKey: "gdanskWW2Museum" },
    { name: "Tramonto sul Motława", description: "Le facciate illuminate al calar del sole sono uno spettacolo gratuito.", imageKey: "gdanskWaterfront" },
  ],
  itineraries: [
    { label: "24 ore", title: "Gdańsk portuale", steps: ["Mattina: Długi Targ e Żuraw", "Pranzo: zuppa di pesce sul Motława", "Pomeriggio: Centro Solidarność", "Sera: passeggiata al Motława con birra artigianale"] },
    { label: "48 ore", title: "Città e mare", steps: ["Giorno 1: centro storico completo", "Giorno 2 mattina: Sopot e molo", "Giorno 2 pomeriggio: spiaggia o spa", "Sera: cena a Sopot con vista mare"] },
    { label: "3 giorni", title: "Tricittà", steps: ["Giorni 1–2: Gdańsk e Sopot", "Giorno 3: gita a Malbork (castello teutonico) o Hel", "Alternativa: kayak sulle foci del Motława", "Ultima sera: concerto all'organo di Oliwa"] },
  ],
  food: [
    { name: "Zupa rybna", description: "Zuppa di pesce baltico, densa e profumata." },
    { name: "Śledź", description: "Aringhe marinare in mille varianti — antipasto tipico." },
    { name: "Pierogi z łososiem", description: "Pierogi al salmone affumicato, fusione locale-baltica." },
    { name: "Goldwasser", description: "Liquore alla radice con scaglie d'oro — souvenir goloso." },
  ],
  foodImageKey: "gdanskSeafood",
  neighborhoods: [
    { name: "Main Town", vibe: "Centro storico", description: "Cuore turistico sul Motława. Hotel boutique e vista fiume." },
    { name: "Wrzeszcz", vibe: "Hipster", description: "Quartiere universitario con caffè di specialità e locali indie." },
    { name: "Sopot", vibe: "Mare e relax", description: "Dormire a Sopot per la spiaggia; 15 minuti in SKM da Gdańsk." },
  ],
  practicalTips: {
    airportTransfer: "SKM urbano: aeroporto → Gdańsk Główny in circa 35 min. Taxi circa 50–70 PLN.",
    payment: "Carte accettate. Contanti utili sui mercati del pesce.",
    language: "Inglese nel turismo. Tedesco talvolta compreso per la vicinanza con la Germania.",
    safety: "Molto sicura. Attenzione alla folla in alta stagione a Sopot.",
    weather: "Estate fresca (18–22°C al mare). Ventoso: porta una giacca anche a luglio.",
    transport: "SKM collega Gdańsk, Sopot e Gdynia (Tricittà). Biglietto integrato conveniente.",
  },
  costs: { hotel: "€85–150", food: "€45–85", transport: "€15–25", attractions: "€25–45", total: "€170–305", note: COST_NOTE },
  faq: [
    { question: "Gdańsk o Sopot: dove dormire?", answer: "Gdańsk per la storia; Sopot per il mare. La SKM le collega in 15 minuti — molti scelgono una notte in ciascuna." },
    { question: "Il mare è balneabile?", answer: "Sì, da giugno ad agosto. L'acqua è più fresca del Mediterraneo ma le spiagge sono curate e attrezzate." },
    { question: "Quanto costa il volo per Danzica?", answer: "Da Milano spesso da €39–59 in bassa stagione. Meno collegamenti diretti dal sud Italia." },
    { question: "Si può visitare Malbork in giornata?", answer: "Sì, il castello teutonico è a circa 1h in treno. Prenota il biglietto online in estate." },
    { question: "Gdańsk è adatta ai bambini?", answer: "Sì: spiaggia, parco Oliwa con scoiattoli, museo interattivo della scienza a Gdynia." },
    { question: "Cosa comprare come souvenir?", answer: "Ambra del Baltico, ceramica di Bolesławiec, liquore Goldwasser e pesce affumicato sottovuoto." },
    { question: "Serve l'auto?", answer: "No nel centro. Utile solo per esplorare la Pomerania o la foce della Vistola." },
    { question: "Quando evitare la folla?", answer: "Agosto a Sopot è il picco. Maggio, giugno e prima settimana di settembre sono ideali." },
  ],
  relatedExperiences: ["lakes", "castles", "traditional-food"],
  relatedDestinations: ["warsaw", "poznan", "wroclaw"],
};

const WROCLAW_GUIDE: DestinationGuide = {
  slug: "wroclaw",
  cityName: "Wrocław",
  flightHubLabel: "Breslavia",
  metaTitle: "Wrocław: guida di viaggio per italiani",
  metaDescription:
    "Wrocław, città dei ponti e dei gnomi: cosa vedere, itinerari, cibo e voli economici dall'Italia.",
  hero: {
    title: "Wrocław — la città dei gnomi e dei ponti",
    subtitle:
      "Isole, canali e architettura gotica: una delle mete più fotogeniche e giovani della Polonia.",
    imageKey: "wroclawMarket",
    imageAlt: "Piazza del Mercato di Wrocław",
    bestFor: ["Weekend romantico", "Fotografia", "Università e vita notturna", "Architettura"],
  },
  quickFacts: {
    bestSeason: "Aprile–ottobre",
    idealDuration: "2–3 giorni",
    airport: "WRO — Copernicus",
    weekendBudget: "€160–280 a coppia (senza volo)",
    flightDistance: "1h 40m–2h 15m da Milano/Roma",
    goodFor: { families: true, couples: true, food: true, nature: false },
  },
  whyVisit: [
    { title: "La caccia ai gnomi", description: "Oltre 600 statuine di gnomi nascoste in città. Un gioco che rende ogni passeggiata un'avventura." },
    { title: "Ostrów Tumski", description: "Isola della Cattedrale: gas lamp posts accesi a mano al tramonto. Atmosfera da fiaba." },
    { title: "Piazza del Mercato colorata", description: "Facciate rinascimentali e il municipio gotico: una delle piazze più belle del paese." },
    { title: "Hub universitario vivace", description: "Studenti, birrerie artigianali e prezzi più bassi di Kraków con altrettanto fascino." },
    { title: "Vicina alla Germania e alla Repubblica Ceca", description: "Ideale per itinerari combinati in Europa centrale." },
  ],
  attractions: [
    { name: "Rynek", description: "Piazza del mercato con municipio e case mercantili colorate.", imageKey: "wroclawMarket" },
    { name: "Ostrów Tumski", description: "Isola cattedrale con Ponte Tumski e lampade a gas.", imageKey: "wroclawCathedral" },
    { name: "Hala Stulecia", description: "Patrimonio UNESCO: cupola modernista e fontane musicali.", imageKey: "wroclawCentennialHall" },
    { name: "Caccia ai gnomi", description: "Scarica l'app e trova le statuine sparse per il centro.", imageKey: "wroclawGnomes" },
    { name: "Ponte Grunwaldzki", description: "Vista sul Odra e sulle isole — perfetto al tramonto.", imageKey: "wroclawGrunwaldBridge" },
    { name: "Mercato coperto", description: "Hala Targowa: prodotti locali e street food autentico.", imageKey: "wroclawMarketHall" },
    { name: "Hydropolis", description: "Museo interattivo dedicato all'acqua — ottimo con bambini.", imageKey: "wroclawHydropolis" },
    { name: "Vicoli del centro", description: "Jatki e le piccole corti medievali dietro la piazza principale.", imageKey: "wroclawJatki" },
  ],
  itineraries: [
    { label: "24 ore", title: "Wrocław essenziale", steps: ["Mattina: Rynek e municipio", "Pranzo: pierogi al mercato coperto", "Pomeriggio: Ostrów Tumski", "Sera: birra artigianale e caccia ai gnomi"] },
    { label: "48 ore", title: "Ponti e gnomi", steps: ["Giorno 1: centro storico + gnomi", "Giorno 2 mattina: Hala Stulecia", "Giorno 2 pomeriggio: Hydropolis o quartiere Nadodrze", "Sera: cena sulle isole"] },
    { label: "3 giorni", title: "Breslavia e dintorni", steps: ["Giorni 1–2: itinerario 48 ore", "Giorno 3: gita a Książ (castello) o Swidnica (chiesa di pace UNESCO)", "Alternativa: canoa sull'Odra", "Ultima sera: concerto all'Auditorium"] },
  ],
  food: [
    { name: "Śląski pieróg", description: "Pierogi della Slesia, spesso ripieni di carne e cavolo." },
    { name: "Rolada śląska", description: "Involtino di manzo con salsa — piatto festivo regionale." },
    { name: "Kluski śląskie", description: "Gnocchi di patate tipici, serviti con stufati." },
    { name: "Piwo craft", description: "Wrocław è capitale della birra artigianale polacca." },
  ],
  foodImageKey: "pierogiCooked",
  neighborhoods: [
    { name: "Stare Miasto", vibe: "Centro", description: "Cuore turistico attorno al Rynek. Massima concentrazione di attrazioni." },
    { name: "Nadodrze", vibe: "Creativo", description: "Ex quartiere operaio rinnovato: murales, gallerie e caffè." },
    { name: "Krzyki", vibe: "Residenziale", description: "Zona verde a sud, conveniente e ben collegata in tram." },
  ],
  practicalTips: {
    airportTransfer: "Bus 106 fino alla stazione centrale ogni 20 min. Taxi circa 60–80 PLN.",
    payment: "Carte ovunque nel centro. Bancomat abbondanti in piazza.",
    language: "Inglese diffuso tra studenti. La città è molto internazionale.",
    safety: "Sicura. Zone da evitare: periferie industriali di notte.",
    weather: "Simile a Kraków. Pioggia possibile tutto l'anno — ombrello consigliato.",
    transport: "Tram efficiente. Centro pedonale. Biglietto 15 min circa 3 PLN.",
  },
  costs: { hotel: "€80–140", food: "€45–75", transport: "€12–20", attractions: "€20–40", total: "€157–275", note: COST_NOTE },
  faq: [
    { question: "Cosa sono i gnomi di Wrocław?", answer: "Piccole statuine di bronzo sparse in città dal 2005. Iniziarono come omaggio al movimento anticomunista Orange Alternative." },
    { question: "Wrocław è più economica di Kraków?", answer: "Leggermente sì, soprattutto per hotel e ristoranti. L'offerta turistica è comparabile." },
    { question: "Quanti ponti ha Wrocław?", answer: "Oltre 100 — da qui il soprannome 'Venice of Poland'. I più belli sono sul Odra e sulle isole." },
    { question: "Vale la pena Hala Stulecia?", answer: "Sì, soprattutto con la fontana musicale serale (spettacolo a pagamento). L'edificio UNESCO è impressionante." },
    { question: "Come arrivare dall'aeroporto di notte?", answer: "Bus limitati dopo mezzanotte. Prenota taxi ufficiale o usa Bolt." },
    { question: "Wrocław con bambini?", answer: "Caccia ai gnomi, Hydropolis e zoo: la città è perfetta per famiglie." },
    { question: "Quanto dista da Praga?", answer: "Circa 3h30 in auto. Combinabile in un tour Europa centrale." },
    { question: "Miglior momento per foto?", answer: "Tramonto su Ostrów Tumski e ora blu sul Rynek illuminato." },
  ],
  relatedExperiences: ["christmas-markets", "traditional-food", "castles"],
  relatedDestinations: ["poznan", "krakow", "warsaw"],
};

const POZNAN_GUIDE: DestinationGuide = {
  slug: "poznan",
  cityName: "Poznań",
  flightHubLabel: "Poznań",
  metaTitle: "Poznań: guida di viaggio per italiani",
  metaDescription:
    "Poznań: piazza rinascimentale, caprette del municipio (Koziołki) e spirito giovane. Guida con itinerari, costi e voli dall'Italia.",
  hero: {
    title: "Poznań — eleganza rinascimentale e energia studentesca",
    subtitle:
      "Dove ogni mezzogiorno due capretti si sfidano sul municipio. Una città elegante, viva e ancora poco battuta dai turisti italiani.",
    imageKey: "poznanMarket",
    imageAlt: "Piazza del Mercato Vecchio di Poznań",
    bestFor: ["Weekend culturale", "Prima scoperta", "Università e locali", "Gastronomia"],
  },
  quickFacts: {
    bestSeason: "Maggio–settembre",
    idealDuration: "1–3 giorni",
    airport: "POZ — Ławica",
    weekendBudget: "€150–260 a coppia (senza volo)",
    flightDistance: "1h 45m–2h 15m da Milano/Roma",
    goodFor: { families: true, couples: true, food: true, nature: true },
  },
  whyVisit: [
    { title: "Il municipio più fotogenico", description: "Case mercantili colorate e il rito dei capretti meccanici a mezzogiorno attirano visitatori da tutta Europa." },
    { title: "Culla della Polonia", description: "Qui nacque il primo stato polacco. Storia antica in un contesto urbano curato e accessibile." },
    { title: "Meno affollata delle grandi mete", description: "Autenticità senza code interminabili. I prezzi restano tra i più convenienti." },
    { title: "Vicino a Berlino e Varsavia", description: "Hub strategico per itinerari tra Polonia e Germania." },
    { title: "Giovane e dinamica", description: "Università, startup e locali moderni accanto a palazzi rinascimentali." },
  ],
  attractions: [
    { name: "Stary Rynek", description: "Piazza del mercato vecchio con municipio rinascimentale.", imageKey: "poznanMarket" },
    { name: "Capretti del municipio", description: "Alle 12:00 i due battibecchi si scontrano 12 volte. Arriva 5 minuti prima.", imageKey: "poznanGoats" },
    { name: "Ostrów Tumski", description: "Cattedrale di San Pietro e Paolo: origini del cristianesimo polacco.", imageKey: "poznanCathedral" },
    { name: "Cytadela", description: "Parco su un'ex fortezza prussiana: musei militari e sentieri verdi.", imageKey: "poznanCytadela" },
    { name: "Malta Lake", description: "Lago artificiale con spiaggia, kayak e area sportiva.", imageKey: "poznanMaltaLake" },
    { name: "Imperial Castle", description: "Residenza imperiale tedesca trasformata in centro culturale.", imageKey: "poznanImperialCastle" },
    { name: "Śródka", description: "Quartiere con murale trompe-l'œil che ricrea una via medievale.", imageKey: "poznanSrodka" },
    { name: "Stary Browar", description: "Centro commerciale in ex birrificio — design e shopping di qualità.", imageKey: "poznanStaryBrowar" },
  ],
  itineraries: [
    { label: "24 ore", title: "Poznań classica", steps: ["Mattina: Stary Rynek e capretti a mezzogiorno", "Pranzo: rogal świętomarciński (cornetto locale)", "Pomeriggio: Ostrów Tumski", "Sera: aperitivo in Śródka"] },
    { label: "48 ore", title: "Storia e natura", steps: ["Giorno 1: centro storico completo", "Giorno 2 mattina: Cytadela", "Giorno 2 pomeriggio: Malta Lake", "Sera: cena in un bistro moderno"] },
    { label: "3 giorni", title: "Poznań e dintorni", steps: ["Giorni 1–2: itinerario 48 ore", "Giorno 3: gita a Gniezno (prima capitale) o Rogalin", "Alternativa: tour enologico nella Grande Polonia", "Ultima sera: concerto al Teatro Wielki"] },
  ],
  food: [
    { name: "Rogal świętomarciński", description: "Cornetto ripieno di noci e crema — dolce simbolo della città." },
    { name: "Pyry z gzikiem", description: "Patate con cottage cheese e erba cipollina — piatto contadino amato." },
    { name: "Ślepy Marcin", description: "Panino dolce con marzapane, tradizione di San Martino." },
    { name: "Piwo z browaru", description: "Birra locale Lech, prodotta proprio a Poznań." },
  ],
  foodImageKey: "poznanRogal",
  neighborhoods: [
    { name: "Śródmieście", vibe: "Centro", description: "Attorno al Rynek. Hotel e ristoranti nel cuore storico." },
    { name: "Jeżyce", vibe: "Bohémien", description: "Quartiere alla moda con bar, gallerie e atmosfera creativa." },
    { name: "Łazarz", vibe: "Tranquillo", description: "Residenziale, ben collegato, ideale per chi preferisce silenzio." },
  ],
  practicalTips: {
    airportTransfer: "Bus 159 fino a Poznań Główny in circa 30 min. Taxi circa 60 PLN.",
    payment: "Carte accettate. Contactless diffuso.",
    language: "Inglese tra giovani. Meno diffuso che a Kraków.",
    safety: "Molto sicura. Città tranquilla anche di notte nel centro.",
    weather: "Continentale: estati calde, inverni freddi. Vento possibile in pianura.",
    transport: "Tram e autobus. Bike sharing in crescita. Centro compatto.",
  },
  costs: { hotel: "€75–130", food: "€40–70", transport: "€10–18", attractions: "€15–35", total: "€140–253", note: COST_NOTE },
  faq: [
    { question: "Perché i capretti si scontrano a mezzogiorno?", answer: "Leggenda medievale: due capretti arrivarono al municipio così tardi che si sfidarono invece di comparire in tribunale. Oggi è un rito turistico." },
    { question: "Poznań vale un viaggio dedicato?", answer: "Sì per un weekend. Ottima anche come tappa tra Varsavia e Berlino." },
    { question: "Quanto costa il volo?", answer: "Da Milano spesso da €36–55. Wizz Air e Ryanair operano collegamenti regolari." },
    { question: "Poznań o Wrocław?", answer: "Wrocław è più scenografica; Poznań più autentica e economica. Simili distanze dall'Italia." },
    { question: "Cosa fare con bambini?", answer: "Malta Lake, zoo, capretti meccanici e museo interattivo dell'industria." },
    { question: "Dove mangiare bene spendendo poco?", answer: "Milk bar nel centro e mercato Wielkopolski per prodotti freschi." },
    { question: "Serve prenotare i ristoranti?", answer: "Solo nei weekend e nei locali più richiesti di Jeżyce." },
    { question: "Come raggiungere Berlino?", answer: "Treno o bus in circa 3–4 ore. Poznań è un ottimo punto di passaggio." },
  ],
  relatedExperiences: ["traditional-food", "museums"],
  relatedDestinations: ["wroclaw", "warsaw", "gdansk"],
};

const ZAKOPANE_GUIDE: DestinationGuide = {
  slug: "zakopane",
  cityName: "Zakopane",
  flightHubLabel: "Katowice (aeroporto più vicino)",
  metaTitle: "Zakopane: guida di viaggio per italiani",
  metaDescription:
    "Zakopane e le Tatra: montagne, sci, Morskie Oko e cucina góralska. Come arrivare dall'Italia e cosa fare in ogni stagione.",
  hero: {
    title: "Zakopane — la porta delle montagne polacche",
    subtitle:
      "Picchi delle Tatra, architettura in legno e aria pulita a due ore di volo dall'Italia. Estate o inverno, sempre spettacolare.",
    imageKey: "zakopaneWooden",
    imageAlt: "Architettura in legno tradizionale a Zakopane con le Tatra",
    bestFor: ["Montagna", "Sci e trekking", "Natura", "Coppie e famiglie attive"],
  },
  quickFacts: {
    bestSeason: "Dic–mar (sci) / giu–set (trekking)",
    idealDuration: "3–5 giorni",
    airport: "KTW — Pyrzowice (Katowice)",
    airportNote: "Circa 2 ore in bus/auto fino a Zakopane. Alternativa: volo a Kraków + 2h",
    weekendBudget: "€200–380 a coppia (senza volo)",
    flightDistance: "1h 40m volo + 2h trasferimento",
    goodFor: { families: true, couples: true, food: true, nature: true },
  },
  whyVisit: [
    { title: "Le Tatra polacche", description: "Morskie Oko, Giewont e sentieri per tutti i livelli. Paesaggi alpini senza i prezzi delle Alpi occidentali." },
    { title: "Stile architettonico unico", description: "Case in legno con tetti ripidi: lo stile Zakopane è patrimonio culturale nazionale." },
    { title: "Sci accessibile", description: "Stazioni come Kasprowy Wierch e Białka Tatrzańska con infrastrutture moderne e prezzi contenuti." },
    { title: "Terme dopo la montagna", description: "Bukovina, Chochołów e Bania: piscine termali con vista sulle cime — perfette dopo il trekking." },
    { title: "Oscypek e cucina montana", description: "Formaggio affumicato, kwaśnica e piatti góralski che scaldano dopo una giornata sulla neve." },
  ],
  attractions: [
    { name: "Krupówki", description: "Via pedonale centrale: negozi, ristoranti e atmosfera montana.", imageKey: "zakopaneWooden" },
    { name: "Morskie Oko", description: "Lago alpino accessibile con passeggiata di 2h o cavallo. Icona delle Tatra.", imageKey: "morskieOko" },
    { name: "Giewont", description: "Montagna simbolo con croce sommitale. Trek impegnativo ma panorama epico.", imageKey: "zakopaneGiewont" },
    { name: "Kasprowy Wierch", description: "Funivia fino a 1.987 m con vista su due paesi. Sci in inverno.", imageKey: "tatraPanorama" },
    { name: "Willa Koliba", description: "Museo dello stile architettonico Zakopane in una villa storica.", imageKey: "zakopaneWooden" },
    { name: "Terme Bukovina", description: "Complesso termale con piscine esterne e vista sulle montagne.", imageKey: "spaBukovina" },
    { name: "Dolina Chochołowska", description: "Valle spettacolare per trekking estivo e sci di fondo invernale.", imageKey: "tatraValley" },
    { name: "Oscypek al mercato", description: "Assaggia il formaggio affumicato direttamente dagli allevatori sul Krupówki.", imageKey: "oscypek" },
  ],
  itineraries: [
    { label: "24 ore", title: "Assaggio delle Tatra", steps: ["Mattina: Krupówki e colazione góralska", "Pomeriggio: funivia Kasprowy o passeggiata facile", "Sera: oscypek grigliato e mulled wine", "Notte: hotel con spa o terme"] },
    { label: "48 ore", title: "Lago e montagna", steps: ["Giorno 1: Krupówki e museo Koliba", "Giorno 2 mattina: trekking a Morskie Oko (parti presto)", "Giorno 2 pomeriggio: terme Bukovina", "Sera: cena con kwaśnica (zuppa acida)"] },
    { label: "3 giorni", title: "Tatra complete", steps: ["Giorno 1: centro e funivia", "Giorno 2: Morskie Oko", "Giorno 3: valle Chochołowska o sci a Białka", "Extra: gita a Slovacchia (Tatranská Lomnica) a 30 min"] },
  ],
  food: [
    { name: "Oscypek", description: "Formaggio di pecora affumicato, grigliato con mirtilli." },
    { name: "Kwaśnica", description: "Zuppa acida di cavolo con carne — piatto forte della montagna." },
    { name: "Bryndzowe halušky", description: "Influenza slovacca: gnocchi con formaggio di pecora." },
    { name: "Kiełbasa z grilla", description: "Salsiccia grigliata sul Krupówki — street food montano." },
  ],
  foodImageKey: "oscypek",
  neighborhoods: [
    { name: "Centro / Krupówki", vibe: "Turistico", description: "Massima comodità e vita notturna. Rumoroso in alta stagione." },
    { name: "Kościeliska", vibe: "Tranquillo", description: "Zona residenziale a ovest, vicina ai sentieri. Più silenziosa." },
    { name: "Białka Tatrzańska", vibe: "Sci", description: "Fuori Zakopane ma ideale per chi viene per la neve e le terme moderne." },
  ],
  practicalTips: {
    airportTransfer: "Da Katowice (KTW): bus Flixbus o auto a noleggio circa 2h. Da Kraków (KRK): bus diretto circa 2h — spesso più comodo.",
    payment: "Carte accettate su Krupówki. Contanti utili sui sentieri e dai pastori.",
    language: "Inglese nel turismo. Meno fuori dal centro.",
    safety: "Sui sentieri: rispetta il meteo e le chiusure. In inverno attrezzatura adeguata obbligatoria.",
    weather: "Montano: impredicibile. Estate 15–22°C in quota; inverno -10°C e neve abbondante.",
    transport: "Auto utile per terme e valli. Bus locali verso Morskie Oko. Parcheggi a pagamento in stagione.",
  },
  costs: { hotel: "€100–200", food: "€50–90", transport: "€30–60", attractions: "€40–80", total: "€220–430", note: COST_NOTE + " Funivia e skipass sci non inclusi." },
  faq: [
    { question: "Meglio volare su Katowice o Kraków per Zakopane?", answer: "Kraków è spesso più comodo: più voli dall'Italia e bus diretti. Katowice funziona se trovi tariffe migliori." },
    { question: "Quando sciare a Zakopane?", answer: "Da dicembre a marzo, con picco a gennaio-febbraio. Białka Tatrzańska ha infrastrutture moderne." },
    { question: "Morskie Oko è difficile?", answer: "Passeggiata di circa 2h A/R su strada asfaltata. Accessibile a famiglie con bambini abituati a camminare." },
    { question: "Serve l'auto?", answer: "Non obbligatoria ma utile per terme e valli. In alta stagione il traffico verso Morskie Oko è intenso." },
    { question: "Zakopane in estate con bambini?", answer: "Sì: sentieri facili, funivia, parchi acquatici e terme. Porta strati e crema solare." },
    { question: "Cosa portare in montagna?", answer: "Scarpe da trekking, giacca impermeabile, acqua e mappa. In inverno: catene o gomme invernali." },
    { question: "Le terme sono aperte tutto l'anno?", answer: "Sì, Bukovina e Chochołów sono tra le più grandi e restano aperte anche in estate come parchi acquatici." },
    { question: "Zakopane o Alpi italiane?", answer: "Panorami simili a costo inferiore. Meno servizi di lusso ma autenticità e prezzi più accessibili." },
  ],
  relatedExperiences: ["mountains", "spa", "traditional-food"],
  relatedDestinations: ["krakow", "wroclaw", "warsaw"],
};

export const DESTINATION_GUIDES: Record<string, DestinationGuide> = {
  krakow: KRAKOW_GUIDE,
  warsaw: WARSAW_GUIDE,
  gdansk: GDANSK_GUIDE,
  wroclaw: WROCLAW_GUIDE,
  poznan: POZNAN_GUIDE,
  zakopane: ZAKOPANE_GUIDE,
};

export function getDestinationGuide(slug: string): DestinationGuide | undefined {
  return DESTINATION_GUIDES[slug];
}

export function getAllGuideSlugs(): string[] {
  return Object.keys(DESTINATION_GUIDES);
}
