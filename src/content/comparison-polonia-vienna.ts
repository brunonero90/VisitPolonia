import type {
  ComparisonLink,
  ComparisonSection,
} from "@/content/comparison-polonia-croazia";

export const comparisonPoloniaVienna = {
  title: "Polonia vs Vienna: quale scegliere per le vacanze?",
  description:
    "Confronto onesto tra Polonia e Vienna per viaggiatori italiani: costi, città, cultura imperiale e voli. Vienna ha fascino e musei di livello mondiale — la Polonia offre più varietà a budget spesso più morbido.",
  keywords: [
    "polonia vs vienna",
    "polonia o vienna vacanze",
    "polonia o vienna",
    "vienna vs polonia",
    "confronto polonia vienna",
  ],
  intro:
    "Polonia e Vienna finiscono spesso nello stesso confronto — soprattutto a dicembre, quando i mercatini viennesi fanno da mito per tutta l'Europa centrale. Vienna è una capitale imperiale con musei, caffè storici e Ringstrasse; la Polonia è un paese intero con Cracovia, Varsavia, Danzica e montagne, spesso a prezzi più contenuti. Questo confronto non vuole sminuire Vienna: è una meta eccellente, ma non identica a un viaggio polacco.",
  sections: [
    {
      id: "costo",
      title: "Costo medio viaggio",
      paragraphs: [
        "Vienna è tra le capitali più care dell'Europa centrale: hotel in centro, cene nei Grätzel turistici e biglietti museali si sommano in fretta. Un weekend viennese può costare quanto una settimana in Polonia con alloggi fuori dal Rynek e pasti in trattorie locali.",
        "In Polonia i prezzi restano generalmente più morbidi su hotel, cibo e trasporti — soprattutto fuori da Cracovia in alta stagione. Il vantaggio polacco emerge quando vuoi visitare più città nello stesso viaggio senza moltiplicare i costi «capitale imperiale».",
        "Per una stima personalizzata sul tuo viaggio in Polonia, usa il nostro calcolatore di budget — sempre con disclaimer: sono fasce indicative, non preventivi.",
      ],
    },
    {
      id: "citta",
      title: "Città e cultura",
      paragraphs: [
        "Vienna vince come capitale d'arte e musica: Hofburg, Kunsthistorisches, Opera e i caffè storici sono un livello difficile da eguagliare in una sola città. L'atmosfera è elegante, ordinata e molto «grande impero» — perfetta per chi ama musei e architettura neoclassica.",
        "La Polonia non si riduce a una sola città. Cracovia offre fascino medievale e storia ebraica; Varsavia musei moderni e una capitale ricostruita con cura; Danzica e Breslavia aggiungono prospettive portuali e universitarie che Vienna da sola non copre.",
        "Se hai 2–4 giorni e vuoi concentrarti su musei di livello mondiale e atmosfera imperiale, Vienna è difficile da battere. Se vuoi un itinerario di una settimana con più città e meno affollamento estivo rispetto al centro di Vienna, la Polonia è più ricca.",
      ],
    },
    {
      id: "natura",
      title: "Natura e stagionalità",
      paragraphs: [
        "Vienna ha parchi splendidi — Prater, Schönbrunn — ma le escursioni naturali richiedono uscire dalla città (Wachau, Salzkammergut in Austria). A dicembre i mercatini viennesi sono iconici; in estate la città è calda e turistica.",
        "La Polonia integra natura nel viaggio: Tatra e Zakopane, Masuria, costa baltica. I mercatini natalizi di Cracovia e Varsavia sono un'alternativa spesso più economica a Vienna a dicembre — senza pretendere di essere identici.",
        "Nessuno dei due è «meglio» in assoluto: Vienna per cultura imperiale e mercatini viennesi; Polonia se vuoi varietà geografica, montagne o mare baltico nello stesso paese.",
      ],
    },
    {
      id: "voli",
      title: "Voli dall'Italia",
      paragraphs: [
        "Vienna (VIE) è ben servita da Milano, Roma, Bologna e Venezia con Austrian, Ryanair, Wizz Air e voli di linea — spesso frequente tutto l'anno.",
        "La Polonia ha più aeroporti di destinazione: Cracovia, Varsavia, Danzica, Breslavia, Poznań. Da Milano e Roma le rotte verso KRK e WAW sono tra le più dense — utile se vuoi flessibilità di orari e stagionalità.",
        "Vienna e la Polonia non sono lontane: alcuni viaggiatori combinano entrambe in un itinerario più lungo via treno o volo interno — ma per un weekend singolo confronta sempre prezzo totale, aeroporto di arrivo e durata, non solo la tariffa base.",
      ],
    },
    {
      id: "per-chi",
      title: "Per chi conviene la Polonia / Per chi conviene Vienna",
      paragraphs: [
        "Scegli Vienna se: ami musei di livello mondiale, caffè storici e musica classica, hai 2–4 giorni e accetti un budget più alto per hotel e cene in centro.",
        "Scegli la Polonia se: vuoi esplorare più destinazioni, cerchi mercatini natalizi con rapporto qualità-prezzo migliore, ti interessano montagne o mare baltico, oppure preferisci città leggermente meno care di Vienna.",
        "Molti italiani visitano entrambe — non è una scelta per sempre. VisitPolonia ti aiuta a pianificare il viaggio polacco; per Vienna confronta sempre più fonti indipendenti.",
      ],
    },
  ] satisfies ComparisonSection[],
  featuredRoutes: [
    { href: "/voli/milano/warsaw", label: "Voli da Milano a Varsavia" },
    { href: "/voli/roma/krakow", label: "Voli da Roma a Cracovia" },
    { href: "/voli/venezia/krakow", label: "Voli da Venezia a Cracovia" },
    { href: "/voli/milano/krakow", label: "Voli da Milano a Cracovia" },
    { href: "/voli/bologna/warsaw", label: "Voli da Bologna a Varsavia" },
  ] satisfies ComparisonLink[],
  featuredDestinations: [
    { href: "/destinations/warsaw", label: "Guida a Varsavia" },
    { href: "/destinations/krakow", label: "Guida a Cracovia" },
    { href: "/destinations/gdansk", label: "Guida a Danzica" },
  ] satisfies ComparisonLink[],
};
