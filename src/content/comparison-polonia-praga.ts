import type {
  ComparisonLink,
  ComparisonSection,
} from "@/content/comparison-polonia-croazia";

export const comparisonPoloniaPraga = {
  title: "Polonia vs Praga: quale scegliere per le vacanze?",
  description:
    "Confronto onesto tra Polonia e Praga per viaggiatori italiani: costi, città, natura e voli. Praga ha punti di forza reali — la Polonia offre più varietà oltre una sola città.",
  keywords: [
    "polonia vs praga",
    "polonia o praga vacanze",
    "polonia o praga",
    "praga vs polonia",
    "confronto polonia praga",
  ],
  intro:
    "Polonia e Praga finiscono spesso nello stesso confronto — e ha senso: entrambe sono nell'Europa centrale, raggiungibili in low-cost e spesso più economiche di Parigi o Barcellona. Ma non è la stessa scelta: Praga è una città iconica; la Polonia è un paese intero con Cracovia, Varsavia, Danzica e montagne. Questo confronto non vuole venderti una meta a tutti i costi.",
  sections: [
    {
      id: "costo",
      title: "Costo medio viaggio",
      paragraphs: [
        "Praga resta una delle capitali europee più convenienti per un city break: birra, cena e hotel in centro possono costare meno che in molte città italiane, soprattutto fuori dai weekend di ponti europei.",
        "In Polonia i prezzi sono simili o leggermente inferiori su molte voci — soprattutto fuori da Cracovia nel periodo di punta. Il vantaggio polacco emerge quando vuoi visitare più città nello stesso viaggio: treni efficienti e hotel fuori dal centro storico mantengono il budget basso.",
        "Per una stima personalizzata sul tuo viaggio in Polonia, usa il nostro calcolatore di budget — sempre con disclaimer: sono fasce indicative, non preventivi.",
      ],
    },
    {
      id: "citta",
      title: "Città e cultura",
      paragraphs: [
        "Praga vince come city break compatto: Old Town, Ponte Carlo, il castello e i vicoli di Malá Strana si girano a piedi in 2–3 giorni intensi. L'atmosfera è immediata — birrifici, jazz, architettura gotica e barocca in un'unica cornice.",
        "La Polonia non si riduce a una sola città. Cracovia compete con Praga per fascino medievale (Rynek, Wawel, Kazimierz). Varsavia offre musei moderni e una storia ricostruita con cura. Danzica, Breslavia e Poznań aggiungono prospettive diverse che Praga da sola non copre.",
        "Se hai solo un weekend e vuoi massimizzare l'effetto «wow» urbano, Praga è difficile da battere. Se vuoi costruire un itinerario di una settimana senza ripetere la stessa atmosfera, la Polonia è più ricca.",
      ],
    },
    {
      id: "natura",
      title: "Natura",
      paragraphs: [
        "Praga è una metropoli fluviale — il Moldava attraversa il centro, ma le escursioni naturali richiedono uscire dalla città (Karlštejn, Bohemian Switzerland). Per chi cerca montagne o laghi, Praga è solo il punto di partenza.",
        "La Polonia integra natura nel viaggio: Tatra e Zakopane per escursioni, Masuria per laghi e canoe, costa baltica a Danzica e Sopot. Puoi alternare città d'arte e paesaggio senza cambiare paese.",
        "Nessuno dei due è «meglio» in assoluto: Praga per il puro urban sightseeing; Polonia se vuoi varietà geografica nello stesso viaggio.",
      ],
    },
    {
      id: "voli",
      title: "Voli dall'Italia",
      paragraphs: [
        "Praga (PRG) è ben servita da Milano, Roma, Bologna e Venezia con Ryanair, Wizz Air e voli di linea — spesso comparabile alle rotte verso Cracovia o Varsavia.",
        "La Polonia ha più aeroporti di destinazione: Cracovia, Varsavia, Danzica, Breslavia, Poznań, Katowice. Da Milano e Roma le frequenze verso Cracovia e Varsavia sono tra le più alte — utile se vuoi flessibilità di orari e stagionalità.",
        "Confronta sempre durata totale e aeroporto di arrivo: Modlin vs Chopin per Varsavia, o PRG vs KRK se oscilli tra Praga e Cracovia — sono città diverse con offerte di volo simili ma non identiche.",
      ],
    },
    {
      id: "per-chi",
      title: "Per chi conviene la Polonia / Per chi conviene Praga",
      paragraphs: [
        "Scegli Praga se: vuoi un city break denso e fotogenico, ami birra artigianale e architettura in pietra, hai 2–4 giorni e non ti serve uscire dalla città.",
        "Scegli la Polonia se: vuoi esplorare più destinazioni, ti interessano mercatini natalizi, storia ebraica, montagne o mare baltico, oppure preferisci città leggermente meno affollate di Praga in alta stagione.",
        "Molti italiani visitano entrambe — non è una scelta per sempre. VisitPolonia ti aiuta a pianificare il viaggio polacco; per Praga confronta sempre più fonti indipendenti.",
      ],
    },
  ] satisfies ComparisonSection[],
  featuredRoutes: [
    { href: "/voli/milano/krakow", label: "Voli da Milano a Cracovia" },
    { href: "/voli/roma/warsaw", label: "Voli da Roma a Varsavia" },
    { href: "/voli/milano/gdansk", label: "Voli da Milano a Danzica" },
    { href: "/voli/bologna/krakow", label: "Voli da Bologna a Cracovia" },
    { href: "/voli/venezia/warsaw", label: "Voli da Venezia a Varsavia" },
  ] satisfies ComparisonLink[],
  featuredDestinations: [
    { href: "/destinations/krakow", label: "Guida a Cracovia" },
    { href: "/destinations/warsaw", label: "Guida a Varsavia" },
    { href: "/destinations/gdansk", label: "Guida a Danzica" },
  ] satisfies ComparisonLink[],
};
