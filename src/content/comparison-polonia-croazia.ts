export interface ComparisonLink {
  href: string;
  label: string;
}

export interface ComparisonSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export const comparisonPoloniaCroazia = {
  title: "Polonia vs Croazia: quale scegliere per le vacanze?",
  description:
    "Confronto onesto tra Polonia e Croazia per viaggiatori italiani: costi, città, natura, mare e voli. Senza propaganda — entrambi i paesi hanno punti di forza reali.",
  keywords: [
    "polonia vs croazia",
    "polonia o croazia vacanze",
    "polonia o croazia",
    "confronto polonia croazia",
  ],
  intro:
    "Polonia e Croazia attirano italiani per motivi simili — cultura europea, prezzi spesso più bassi dell'Italia nord-occidentale, voli low-cost — ma offrono esperienze diverse. Questo confronto è pensato per chi sta decidendo dove andare, non per venderti una meta a tutti i costi.",
  sections: [
    {
      id: "costo",
      title: "Costo medio viaggio",
      paragraphs: [
        "In generale la Polonia resta leggermente più economica su alloggi, cibo e trasporti urbani rispetto alla Croazia costiera in alta stagione. Cracovia o Varsavia in settembre costano meno di Spalato o Dubrovnik a luglio, dove l'afflusso turistico spinge hotel e ristoranti.",
        "La Croazia può essere conveniente fuori stagione (maggio, giugno, settembre) o nell'entroterra (Zagabria, Osijek), ma il litorale adriatico in agosto è spesso paragonabile ai prezzi italiani per le sistemazioni fronte mare.",
        "Per una stima personalizzata sul tuo viaggio in Polonia, usa il nostro calcolatore di budget — sempre con disclaimer: sono fasce indicative, non preventivi.",
      ],
    },
    {
      id: "citta",
      title: "Città e cultura",
      paragraphs: [
        "La Polonia offre città storiche dense e compatte: Cracovia (medievale, UNESCO), Varsavia (moderna, ricostruita con cura), Danzica (baltica, mercantile). L'offerta museale e musicale è forte e meno affollata che nei hotspot croati estivi.",
        "La Croazia eccelle con Diocleziano a Spalato, le mura di Dubrovnik e un'eredità mediterranea immediata. Se cerchi atmosfera da 'Sud d'Europa' con caffè all'aperto e pietra calda, la Croazia costiera vince sul feeling.",
        "Se ti interessa l'Europa centrale — mercatini, birrifici, storia polacca e ebraica, jazz a Varsavia — la Polonia è più ricca di angoli inaspettati.",
      ],
    },
    {
      id: "natura",
      title: "Natura e mare",
      paragraphs: [
        "La Croazia ha un vantaggio evidente sul mare: acque cristalline dell'Adriatico, isole (Hvar, Brač, Korčula), baie accessibili in barca. Per una vacanza balneare classica, la Croazia è la scelta naturale.",
        "La Polonia compensa con natura diversa: laghi della Masuria, Tatra e Zakopane per escursioni, costa baltica a Danzica e Sopot (più fresca, meno 'caribe'). Ideale se preferisci trekking, foreste e città d'arte a un mare balneare.",
        "Nessuno dei due paesi è 'meglio' in assoluto: dipende se cerchi spiaggia e snorkeling o montagne e città storiche.",
      ],
    },
    {
      id: "voli",
      title: "Voli dall'Italia",
      paragraphs: [
        "Dall'Italia la Polonia è molto ben collegata in low-cost: Milano, Roma, Bologna e Venezia hanno rotte dirette frequenti verso Cracovia, Varsavia e Danzica. Il nord Italia è il punto di partenza più comodo.",
        "La Croazia è servita da Spalato, Dubrovnik e Zagabria — ottime in estate, a volte più care o con meno frequenza in bassa stagione rispetto alle rotte polacche da Malpensa o Orio al Serio.",
        "Dal sud Italia entrambe le destinazioni possono richiedere scali; conviene confrontare durata totale e orari, non solo il prezzo del biglietto.",
      ],
    },
    {
      id: "per-chi",
      title: "Per chi conviene la Polonia / la Croazia",
      paragraphs: [
        "Scegli la Polonia se: vuoi spendere meno in città, ami storia centroeuropea, mercatini natalizi, birra artigianale, escursioni in montagna o un weekend culturale senza code da crociera.",
        "Scegli la Croazia se: la priorità è il mare Adriatico, isole e vita estiva sul lungomare, o se desideri un mix familiare tra spiaggia e borghi in pietra.",
        "Molti italiani visitano entrambi in anni diversi — non è una scelta definitiva. VisitPolonia ti aiuta a pianificare il viaggio polacco; per la Croazia ti consigliamo di confrontare sempre più fonti indipendenti.",
      ],
    },
  ] satisfies ComparisonSection[],
  featuredRoutes: [
    { href: "/voli/milano/krakow", label: "Voli da Milano a Cracovia" },
    { href: "/voli/milano/gdansk", label: "Voli da Milano a Danzica" },
    { href: "/voli/roma/krakow", label: "Voli da Roma a Cracovia" },
    { href: "/voli/roma/warsaw", label: "Voli da Roma a Varsavia" },
    { href: "/voli/napoli/krakow", label: "Voli da Napoli a Cracovia" },
  ] satisfies ComparisonLink[],
  featuredDestinations: [
    { href: "/destinations/krakow", label: "Guida a Cracovia" },
    { href: "/destinations/gdansk", label: "Guida a Danzica" },
    { href: "/destinations/warsaw", label: "Guida a Varsavia" },
  ] satisfies ComparisonLink[],
};
