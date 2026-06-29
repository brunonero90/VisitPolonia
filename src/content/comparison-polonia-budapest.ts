import type {
  ComparisonLink,
  ComparisonSection,
} from "@/content/comparison-polonia-croazia";

export const comparisonPoloniaBudapest = {
  title: "Polonia vs Budapest: quale scegliere per le vacanze?",
  description:
    "Confronto onesto tra Polonia e Budapest per viaggiatori italiani: costi, città, terme, natura e voli. Budapest ha punti di forza reali — la Polonia offre più varietà oltre una sola capitale.",
  keywords: [
    "polonia vs budapest",
    "polonia o budapest vacanze",
    "polonia o budapest",
    "budapest vs polonia",
    "confronto polonia budapest",
  ],
  intro:
    "Polonia e Budapest finiscono spesso nello stesso confronto — e ha senso: entrambe sono nell'Europa centrale, raggiungibili in low-cost e spesso più economiche di Parigi o Vienna. Ma non è la stessa scelta: Budapest è una capitale doppia sul Danubio; la Polonia è un paese intero con Cracovia, Varsavia, Danzica e montagne. Questo confronto non vuole venderti una meta a tutti i costi.",
  sections: [
    {
      id: "costo",
      title: "Costo medio viaggio",
      paragraphs: [
        "Budapest resta una delle capitali europee più convenienti per un city break: cene, birra e hotel fuori dal massimo del weekend possono costare meno che in molte città italiane, soprattutto se eviti i ristoranti turistici di Váci utca.",
        "In Polonia i prezzi sono simili o leggermente inferiori su molte voci — soprattutto fuori da Cracovia nel periodo di punta. Il vantaggio polacco emerge quando vuoi visitare più città nello stesso viaggio: treni efficienti e hotel fuori dal centro storico mantengono il budget basso.",
        "Per una stima personalizzata sul tuo viaggio in Polonia, usa il nostro calcolatore di budget — sempre con disclaimer: sono fasce indicative, non preventivi.",
      ],
    },
    {
      id: "citta",
      title: "Città e cultura",
      paragraphs: [
        "Budapest vince come city break compatto: Buda Castle, il Parlamento sul Danubio, i bagni termali storici e i ruin bar di Pest si girano in 2–4 giorni intensi. L'atmosfera è immediata — architettura imperiale, vita notturna e un fiume che attraversa tutto.",
        "La Polonia non si riduce a una sola città. Cracovia compete con Budapest per fascino medievale (Rynek, Wawel, Kazimierz). Varsavia offre musei moderni e una storia ricostruita con cura. Danzica, Breslavia e Poznań aggiungono prospettive diverse che Budapest da sola non copre.",
        "Se hai solo un weekend e vuoi massimizzare l'effetto «wow» urbano con terme incluse, Budapest è difficile da battere. Se vuoi costruire un itinerario di una settimana senza ripetere la stessa atmosfera, la Polonia è più ricca.",
      ],
    },
    {
      id: "natura",
      title: "Natura e terme",
      paragraphs: [
        "Budapest è famosa per le terme — Széchenyi, Gellért e i bagni storici sono un'esperienza unica in Europa centrale. Il Danubio attraversa il centro, ma le escursioni naturali richiedono uscire dalla città (Balaton, montagne del nord).",
        "La Polonia integra natura nel viaggio: Tatra e Zakopane per escursioni, Masuria per laghi e canoe, costa baltica a Danzica e Sopot. Puoi alternare città d'arte e paesaggio senza cambiare paese — con terme minori in alcune regioni, ma non al livello culturale di Budapest.",
        "Nessuno dei due è «meglio» in assoluto: Budapest per terme, Danubio e nightlife compatta; Polonia se vuoi varietà geografica e più città nello stesso viaggio.",
      ],
    },
    {
      id: "voli",
      title: "Voli dall'Italia",
      paragraphs: [
        "Budapest (BUD) è ben servita da Milano, Roma, Bologna e Venezia con Ryanair, Wizz Air e voli di linea — spesso comparabile alle rotte verso Cracovia o Varsavia.",
        "La Polonia ha più aeroporti di destinazione: Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice. Da Milano e Roma le frequenze verso Cracovia e Varsavia sono tra le più alte — utile se vuoi flessibilità di orari e stagionalità.",
        "Confronta sempre durata totale e aeroporto di arrivo: BUD vs KRK o WAW se oscilli tra Budapest e Polonia — sono offerte simili ma non identiche, soprattutto dal sud Italia.",
      ],
    },
    {
      id: "per-chi",
      title: "Per chi conviene la Polonia / Per chi conviene Budapest",
      paragraphs: [
        "Scegli Budapest se: vuoi un city break denso con terme, ami il Danubio e i ruin bar, hai 2–4 giorni e non ti serve uscire dalla città.",
        "Scegli la Polonia se: vuoi esplorare più destinazioni, ti interessano mercatini natalizi, storia ebraica, montagne o mare baltico, oppure preferisci città leggermente meno affollate di Budapest in alta stagione.",
        "Molti italiani visitano entrambe — non è una scelta per sempre. VisitPolonia ti aiuta a pianificare il viaggio polacco; per Budapest confronta sempre più fonti indipendenti.",
      ],
    },
  ] satisfies ComparisonSection[],
  featuredRoutes: [
    { href: "/voli/milano/warsaw", label: "Voli da Milano a Varsavia" },
    { href: "/voli/roma/krakow", label: "Voli da Roma a Cracovia" },
    { href: "/voli/venezia/warsaw", label: "Voli da Venezia a Varsavia" },
    { href: "/voli/milano/krakow", label: "Voli da Milano a Cracovia" },
    { href: "/voli/bologna/krakow", label: "Voli da Bologna a Cracovia" },
  ] satisfies ComparisonLink[],
  featuredDestinations: [
    { href: "/destinations/warsaw", label: "Guida a Varsavia" },
    { href: "/destinations/krakow", label: "Guida a Cracovia" },
    { href: "/destinations/gdansk", label: "Guida a Danzica" },
  ] satisfies ComparisonLink[],
};
