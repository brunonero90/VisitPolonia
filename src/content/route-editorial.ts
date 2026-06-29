export type RouteEditorial = {
  emotionalSubtitle: string;
  whyThisRoute: string;
};

const ROUTE_EDITORIAL: Record<string, RouteEditorial> = {
  "milano-krakow": {
    emotionalSubtitle:
      "Il Rynek all'alba, il Wawel sul fiume: Cracovia è la Polonia che gli italiani amano al primo sguardo.",
    whyThisRoute:
      "Da Malpensa e Orio al Serio partono più collegamenti verso Cracovia che da qualsiasi altra città italiana. È la rotta con più frequenza low-cost verso la Polonia — ideale per un weekend lungo o come base per esplorare il sud del paese in treno.",
  },
  "milano-warsaw": {
    emotionalSubtitle:
      "Varsavia mescola grattacieli moderni e città vecchia ricostruita: capitale vivace, meno turistica di Cracovia.",
    whyThisRoute:
      "Milano offre sia voli Ryanair/Wizz verso Modlin che collegamenti di linea su Chopin con LOT. Varsavia funziona bene come hub per spostarsi in treno verso Gdańsk, Łódź o la Masuria — utile se vuoi vedere più di una regione in un solo viaggio.",
  },
  "milano-gdansk": {
    emotionalSubtitle:
      "Danzica sul Baltico: facciate colorate, storia solida e mare d'estate a poche ore dall'Italia.",
    whyThisRoute:
      "L'estate baltica è breve ma intensa — luglio e agosto regalano giornate lunghe lungo la Motława. Da Milano i voli diretti sono stagionali ma frequenti in primavera e autunno; la città è compatta e si gira bene a piedi dal centro storico.",
  },
  "roma-krakow": {
    emotionalSubtitle:
      "Da Fiumicino a Balice in due ore: Cracovia resta la porta d'accesso più iconica alla Polonia.",
    whyThisRoute:
      "Roma ha un buon mix di low-cost e voli di linea verso Cracovia. La città polacca è gestibile in 2–3 giorni intensi oppure come tappa in un itinerario più lungo verso Zakopane o Wieliczka — entrambe raggiungibili in giornata.",
  },
  "roma-warsaw": {
    emotionalSubtitle:
      "La Varsavia che non ti aspetti: musei d'avanguardia, Łazienki verdi e una scena gastronomica in crescita.",
    whyThisRoute:
      "Da Fiumicino e Ciampino i collegamenti verso Varsavia sono tra i più stabili dal centro-sud Italia. LOT collega Roma con Chopin in volo di linea; i low-cost usano spesso Modlin, a nord-est della città — controlla sempre l'aeroporto di arrivo prima di prenotare.",
  },
  "roma-gdansk": {
    emotionalSubtitle:
      "Il Baltico a nord: Danzica regala un contrasto netto rispetto alle città del sud Italia.",
    whyThisRoute:
      "I voli da Roma verso Danzica sono diretti in alta stagione e utili per chi parte dal Lazio senza passare da Milano. La città è perfetta per chi ama architettura e storia marittima — meno affollata di Cracovia nei mesi estivi.",
  },
  "napoli-krakow": {
    emotionalSubtitle:
      "Dal Vesuvio al Wawel: collegare il sud Italia alla città medievale più visitata della Polonia.",
    whyThisRoute:
      "Napoli ha voli diretti verso Cracovia con i principali low-cost europei — un'opzione concreta per chi vuole evitare lo scalo a Milano o Roma. L'aeroporto di Capodichino è compatto; in bassa stagione conviene confrontare anche le coincidenze via nord Italia.",
  },
  "napoli-warsaw": {
    emotionalSubtitle:
      "Varsavia dal sud: meno scontata di Cracovia, ma comoda per chi parte da Campania.",
    whyThisRoute:
      "I collegamenti Napoli–Varsavia sono diretti con Wizz Air e Ryanair in diverse stagioni. Varsavia è ottima se cerchi musei, vita notturna e collegamenti ferroviari verso il resto del paese — tieni presente che Modlin e Chopin sono aeroporti diversi con tempi di trasferimento diversi.",
  },
  "napoli-gdansk": {
    emotionalSubtitle:
      "Dal Mediterraneo al Baltico: un salto di clima e cultura che vale la coincidenza.",
    whyThisRoute:
      "Questa rotta richiede di solito uno scalo — spesso via Milano, Roma o un hub europeo. Ha senso se parti da Napoli e trovi una coincidenza comoda; confronta sempre il tempo totale di viaggio rispetto a un volo da nord Italia, dove i diretti sono più frequenti.",
  },
  "bologna-krakow": {
    emotionalSubtitle:
      "L'Emilia-Romagna verso la città reale polacca: vicina, pratica, ricca di storia.",
    whyThisRoute:
      "Bologna è un aeroporto regionale ben servito da Ryanair verso Cracovia — utile per chi vive tra Emilia e Toscana senza raggiungere Malpensa. I voli sono spesso mattutini: combina bene con un check-in in città vecchia il primo pomeriggio.",
  },
  "venezia-krakow": {
    emotionalSubtitle:
      "Dalla laguna alla piazza più fotografata d'Europa centrale, in un salto breve.",
    whyThisRoute:
      "Da Treviso e Venezia Marco Polo i low-cost coprono Cracovia con buona frequenza. È una rotta comoda per il nord-est italiano e per chi vuole abbinare il Veneto a un weekend polacco senza passare da Milano.",
  },
  "palermo-krakow": {
    emotionalSubtitle:
      "Dall'isola al continente: Cracovia come meta culturale raggiungibile dalla Sicilia.",
    whyThisRoute:
      "Da Palermo i collegamenti verso Cracovia passano quasi sempre per uno scalo — Milano, Roma o un hub low-cost europeo. Conviene confrontare durata totale e orari; quando la coincidenza è breve, Cracovia resta una meta gestibile in 3–4 giorni con molto da vedere.",
  },
};

export function getRouteEditorial(routeId: string): RouteEditorial | null {
  return ROUTE_EDITORIAL[routeId] ?? null;
}
