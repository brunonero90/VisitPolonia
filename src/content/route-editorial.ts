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
  "milano-wroclaw": {
    emotionalSubtitle:
      "Breslavia oltre la cartolina: ponti, nani di bronzo e atmosfera universitaria meno affollata di Cracovia.",
    whyThisRoute:
      "Da Malpensa e Orio al Serio i low-cost coprono Wrocław con frequenza crescente — utile se hai già visto Cracovia o cerchi una città polacca più «vissuta» e meno saturata nei weekend di ponti. Il centro è compatto: Rynek, Ostrow Tumski e il quartiere dei ponti si girano in due giorni intensi.",
  },
  "milano-poznan": {
    emotionalSubtitle:
      "Poznań dall'hub lombardo: mercato rinascimentale e birra artigianale fuori dai radar turistici.",
    whyThisRoute:
      "Milano–Poznań è una rotta low-cost affidabile per chi vuole esplorare la Polonia occidentale senza passare da Cracovia. Poznań è fieristica, vivace e spesso più economica sulle sistemazioni rispetto a Balice in alta stagione — ottima base per chi ama città meno iconiche ma autentiche.",
  },
  "milano-katowice": {
    emotionalSubtitle:
      "Katowice da Milano: l'aeroporto low-cost dell'area di Cracovia, con trasferimento da calcolare.",
    whyThisRoute:
      "KTW (Pyrzowice) è spesso più conveniente di KRK sui biglietti Ryanair/Wizz da Milano — ma non confonderlo con il centro di Cracovia: bus o treno richiedono circa un'ora. Ha senso se il risparmio sul volo supera il tempo extra; confronta sempre prezzo totale e orario di arrivo.",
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
  "roma-wroclaw": {
    emotionalSubtitle:
      "Da Roma a Breslavia: un'alternativa medievale a Cracovia, raggiungibile dal Lazio.",
    whyThisRoute:
      "Fiumicino e Ciampino collegano Wrocław con low-cost in diverse stagioni — meno frequente di Roma–Cracovia ma utile se cerchi varietà. Wrocław offre architettura gotica, mercato del pesce e atmosfera studentesca; spesso meno affollata di Balice in luglio.",
  },
  "roma-poznan": {
    emotionalSubtitle:
      "Poznań dal Lazio: città fieristica e Old Market, lontana dai soliti circuiti.",
    whyThisRoute:
      "I collegamenti Roma–Poznań sono stagionali ma esistono con Wizz e Ryanair — confronta sempre con un volo Roma–Cracovia se oscilli tra le due città. Poznań è vivace, gastronomica e meno turistica; utile per chi vuole una Polonia occidentale autentica.",
  },
  "roma-katowice": {
    emotionalSubtitle:
      "Katowice da Roma: volo sull'area di Cracovia, non sul Rynek.",
    whyThisRoute:
      "KTW attira low-cost da Fiumicino quando il prezzo batte KRK — ricorda che il trasferimento verso Cracovia richiede circa un'ora in bus o treno. Conviene se risparmi sul biglietto e accetti il tempo extra; per un weekend stretto, Balice resta più comodo.",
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
  "palermo-warsaw": {
    emotionalSubtitle:
      "Varsavia dal PMO: capitale moderna raggiungibile dalla Sicilia con pazienza sugli scali.",
    whyThisRoute:
      "Da Palermo non aspettarti un diretto quotidiano verso Varsavia — la norma è uno scalo via Milano, Roma o un hub europeo. Controlla sempre Chopin (WAW) vs Modlin (WMI): sono aeroporti diversi con tempi di trasferimento diversi. Con coincidenza comoda, Varsavia funziona per musei, Łazienki e treni verso il resto del paese.",
  },
  "palermo-gdansk": {
    emotionalSubtitle:
      "Dal Mediterraneo al Baltico: Danzica con facciate sul Motława, non un mare adriatico.",
    whyThisRoute:
      "Palermo–Danzica richiede quasi sempre uno scalo — confronta durata totale con un volo da Milano, dove i diretti sono più frequenti in estate. Gdańsk regala architettura portuale e storia della Solidarność; Sopot è a 15 minuti in SKM se vuoi spiaggia baltica. Non confondere il clima con il sud Italia: acqua più fresca, estati brevi ma luminose.",
  },
  "palermo-wroclaw": {
    emotionalSubtitle:
      "Breslavia dalla Sicilia: città dei ponti e dei nani, meno battuta di Cracovia.",
    whyThisRoute:
      "Da PMO i voli verso Breslavia passano di solito per hub italiani o europei — raro trovare un diretto comodo. Wrocław è compatta, vivace e spesso meno affollata di Cracovia in alta stagione. Ha senso se cerchi un'alternativa al classico weekend su Balice e accetti il tempo di viaggio totale.",
  },
  "palermo-poznan": {
    emotionalSubtitle:
      "Poznań dal sud: città fieristica e mercato dell'Old Market, fuori dai soliti radar.",
    whyThisRoute:
      "La rotta Palermo–Poznań non è tra le più servite: preparati a uno scalo e confronta prezzo con durata. Poznań è utile per chi vuole una Polonia meno turistica, con ottima birra artigianale e collegamenti verso Berlino e Varsavia. Verifica sempre orari di coincidenza — sotto 75 minuti tra terminal diversi è rischioso.",
  },
  "palermo-katowice": {
    emotionalSubtitle:
      "Katowice come porta sull'area di Cracovia — con scalo dalla Sicilia, ma tariffe interessanti.",
    whyThisRoute:
      "KTW (Pyrzowice) è l'aeroporto dell'area di Cracovia spesso usato dai low-cost — bus o treno verso il centro di Cracovia in circa un'ora. Da Palermo arrivi quasi sempre via scalo; ha senso se il prezzo totale batte un volo su KRK con coincidenza peggiore. Confronta sempre tempo totale, non solo il biglietto.",
  },
  "bologna-warsaw": {
    emotionalSubtitle:
      "Dall'Emilia alla capitale polacca: Bologna come scalo naturale per l'Appennino.",
    whyThisRoute:
      "Marconi collega Varsavia con Ryanair e Wizz in diverse stagioni — comodo per chi vive in Emilia-Romagna senza raggiungere Malpensa. Tieni presente Chopin vs Modlin all'arrivo: Modlin richiede navetta aggiuntiva. Varsavia è ottima base per treni veloci verso Gdańsk, Łódź o Cracovia.",
  },
  "bologna-gdansk": {
    emotionalSubtitle:
      "Bologna verso il Baltico: Danzica e il mercato sul Motława a due ore di volo.",
    whyThisRoute:
      "Da Bologna i low-cost coprono Danzica in primavera e estate con buona frequenza — utile per chi parte dal centro-nord senza passare da Milano. La città è compatta sul fiume; per il mare balneabile Sopot è a un quarto d'ora in treno. Maggio e settembre offrono il miglior equilibrio clima-prezzo.",
  },
  "bologna-wroclaw": {
    emotionalSubtitle:
      "Dall'Emilia a Breslavia: ponti e mercati, meno code che su Cracovia.",
    whyThisRoute:
      "Marconi collega Wrocław con Ryanair in diverse stagioni — pratico per Emilia-Romagna e Toscana senza raggiungere Malpensa. Wrocław è compatta e vivace; ideale se hai già visitato Cracovia o preferisci una città polacca meno affollata nei weekend di ponti.",
  },
  "bologna-poznan": {
    emotionalSubtitle:
      "Poznań da Bologna: birra artigianale e Stary Rynek a volo regionale.",
    whyThisRoute:
      "Bologna–Poznań è una rotta low-cost utile per chi vive nell'Appennino settentrionale. Poznań offre mercato rinascimentale, scena gastronomica e prezzi spesso contenuti — diversa da Cracovia per atmosfera e posizione geografica verso Berlino e Varsavia.",
  },
  "bologna-katowice": {
    emotionalSubtitle:
      "Katowice da Bologna: accesso low-cost all'area di Cracovia.",
    whyThisRoute:
      "KTW da Marconi può costare meno di KRK su alcune date — calcola sempre il trasferimento di circa un'ora verso il centro di Cracovia. Ha senso per chi parte da Bologna, trova un buon prezzo e non ha fretta di raggiungere il Rynek subito dopo l'atterraggio.",
  },
  "venezia-warsaw": {
    emotionalSubtitle:
      "Dal Veneto a Varsavia: Chopin o Modlin, due aeroporti da verificare prima di prenotare.",
    whyThisRoute:
      "Treviso e Marco Polo servono Varsavia con low-cost regolari — pratico per il nord-est italiano. Varsavia mescola musei del Novecento, Łazienki e vita notturna; meno «cartolina medievale» di Cracovia ma più hub ferroviario. Controlla sempre quale aeroporto polacco atterri: Modlin è più lontano dal centro.",
  },
  "venezia-gdansk": {
    emotionalSubtitle:
      "Venezia e il Baltico: Danzica come contrasto netto con la laguna.",
    whyThisRoute:
      "Da Treviso e Venezia i collegamenti verso GDN sono stagionali ma frequenti in estate — ideali per chi vuole abbinare il Veneto a un weekend sul Motława. Gdańsk è storia portuale e Solidarność, non spiaggia tropicale; per sabbia baltica aggiungi Sopot in giornata. Confronta orari mattutini: combina bene con check-in in città vecchia il primo pomeriggio.",
  },
  "venezia-wroclaw": {
    emotionalSubtitle:
      "Dal Veneto a Breslavia: città dei ponti raggiungibile da Treviso e Marco Polo.",
    whyThisRoute:
      "Treviso e Venezia servono Wrocław con low-cost regolari — comodo per il nord-est senza passare da Milano. Wrocław regala un Rynek colorato e atmosfera meno turistica di Cracovia; utile per un secondo viaggio in Polonia o per chi cerca prezzi hotel più contenuti.",
  },
  "venezia-poznan": {
    emotionalSubtitle:
      "Poznań dal Veneto: mercato e birrifici, fuori dal circuito Cracovia–Varsavia.",
    whyThisRoute:
      "Da Treviso i collegamenti verso Poznań sono stagionali ma esistono — confronta frequenza e prezzo con Venezia–Cracovia se non hai ancora scelto la meta. Poznań è fieristica e gastronomica; diversa da Balice per posizione e carattere urbano.",
  },
  "venezia-katowice": {
    emotionalSubtitle:
      "Katowice da Venezia: KTW come alternativa economica a Balice.",
    whyThisRoute:
      "I low-cost da Treviso verso KTW possono battere il prezzo su KRK — ma il centro di Cracovia è a circa un'ora di trasferimento. Valuta tempo totale e costo del bus/treno prima di prenotare; per un weekend di 2 notti, l'ora extra pesa sul budget tempo.",
  },
  "napoli-wroclaw": {
    emotionalSubtitle:
      "Dal Vesuvio ai ponti di Breslavia: una Polonia alternativa raggiungibile da Capodichino.",
    whyThisRoute:
      "Napoli–Breslavia non è tra le rotte più dense: spesso uno scalo via nord Italia o hub europeo. Wrocław regala Rynek colorato, quartiere universitario e atmosfera meno affollata di Cracovia. Conviene se trovi una coincidenza comoda da Capodichino o se preferisci questa città a Balice per un weekend diverso.",
  },
  "napoli-poznan": {
    emotionalSubtitle:
      "Poznań dal sud: mercato rinascimentale e birra artigianale, fuori dai classici radar.",
    whyThisRoute:
      "I collegamenti Napoli–Poznań sono limitati — confronta sempre scali, durata e prezzo con una partenza da Milano o Roma. Poznań è vivace, fieristica e meno turistica di Cracovia; utile per chi vuole esplorare la Polonia occidentale. In estate verifica margine sulle coincidenze: Capodichino in alta stagione può essere congestionato.",
  },
  "napoli-katowice": {
    emotionalSubtitle:
      "Katowice da Napoli: l'aeroporto dell'area di Cracovia, con scalo quasi sempre.",
    whyThisRoute:
      "KTW è spesso la porta low-cost verso Cracovia — trasferimento in bus o treno di circa un'ora. Da Napoli la rotta richiede di solito uno scalo; ha senso se il prezzo totale batte un volo su KRK con coincidenza peggiore. Confronta tempo totale di viaggio e costo del trasferimento aeroporto–Cracovia prima di prenotare.",
  },
  "bari-krakow": {
    emotionalSubtitle:
      "Da Bari a Cracovia: la Puglia verso la città medievale più amata d'Europa centrale.",
    whyThisRoute:
      "Da BRI i collegamenti verso Cracovia passano quasi sempre per uno scalo — Milano, Roma o un hub low-cost europeo. Confronta durata totale e orari con una partenza da nord Italia, dove i diretti sono più frequenti. Quando la coincidenza è comoda, Cracovia resta gestibile in 3–4 giorni con Rynek, Wawel e Kazimierz.",
  },
  "bari-warsaw": {
    emotionalSubtitle:
      "Varsavia dalla Puglia: capitale moderna raggiungibile da BRI con pazienza sugli scali.",
    whyThisRoute:
      "Bari–Varsavia non è una rotta diretta quotidiana: preparati a uno scalo via hub italiano o europeo. Controlla Chopin (WAW) vs Modlin (WMI) all'arrivo — tempi di trasferimento diversi. Ha senso se parti dal sud-est e trovi una coincidenza con margine; in estate evita scali sotto 75 minuti tra terminal.",
  },
  "bari-gdansk": {
    emotionalSubtitle:
      "Dal Adriatico pugliese al Baltico: Danzica sul Motława, non un mare mediterraneo.",
    whyThisRoute:
      "Da Bari verso Gdańsk serve quasi sempre uno scalo — confronta tempo totale con un volo da Milano o Roma. Gdańsk regala facciate colorate sul fiume e storia della Solidarność; Sopot è a 15 minuti in SKM se cerchi spiaggia baltica. Clima e stagione balneare non sono quelli della Puglia: estati brevi e fresche sul Baltico.",
  },
  "bari-wroclaw": {
    emotionalSubtitle:
      "Breslavia dalla Puglia: città dei ponti come alternativa meno affollata a Cracovia.",
    whyThisRoute:
      "BRI–Wrocław richiede di solito uno scalo via nord Italia o hub europeo. Wrocław è compatta, vivace e spesso meno satura di Balice in alta stagione. Conviene se cerchi una seconda città polacca o preferisci un weekend diverso dal classico Cracovia — ma accetta il tempo di viaggio totale dal sud-est.",
  },
  "bari-poznan": {
    emotionalSubtitle:
      "Poznań da Bari: mercato rinascimentale e birra artigianale, fuori dai soliti radar.",
    whyThisRoute:
      "La rotta Bari–Poznań è tra le meno servite: scalo quasi certo e confronto prezzo/durata obbligatorio con Milano o Roma. Poznań è fieristica e gastronomica — utile per chi vuole la Polonia occidentale senza passare da Cracovia. Verifica margine sulle coincidenze da BRI in alta stagione.",
  },
  "bari-katowice": {
    emotionalSubtitle:
      "Katowice da Bari: KTW come accesso low-cost all'area di Cracovia.",
    whyThisRoute:
      "KTW attira low-cost quando il prezzo batte KRK — da Bari arrivi via scalo e il centro di Cracovia è a circa un'ora di bus o treno. Ha senso solo se il risparmio sul biglietto compensa tempo extra e trasferimento; per un weekend stretto, un volo su Balice con coincidenza migliore può vincere.",
  },
  "catania-katowice": {
    emotionalSubtitle:
      "Katowice da Catania: l'aeroporto dell'area di Cracovia, con scalo dalla Sicilia orientale.",
    whyThisRoute:
      "Da CTA verso KTW quasi sempre uno scalo — Milano, Roma o hub europeo. Il trasferimento aeroporto–Cracovia richiede circa un'ora: calcola tempo totale prima di prenotare. Conviene se il prezzo totale batte un volo su KRK con coincidenza peggiore da Sicilia orientale.",
  },
  "catania-krakow": {
    emotionalSubtitle:
      "Dall'Etna al Wawel: Cracovia raggiungibile da Fontanarossa con scalo.",
    whyThisRoute:
      "Da Catania i collegamenti verso Cracovia passano quasi sempre per uno scalo — confronta con Palermo PMO se parti da altra parte della Sicilia. Quando la coincidenza è comoda, Cracovia offre un weekend denso di storia medievale; in estate lascia margine sui ritardi del primo tratto CTA–hub.",
  },
  "catania-warsaw": {
    emotionalSubtitle:
      "Varsavia da Catania: capitale polacca dalla costa ionica, con scalo quasi sempre.",
    whyThisRoute:
      "CTA–Varsavia non è diretta: hub italiano o europeo nella norma. Controlla Chopin vs Modlin all'arrivo e confronta durata totale con un volo da Milano. Varsavia funziona per musei e Łazienki se accetti il tempo di viaggio dal sud; per weekend brevi, valuta se lo scalo lascia abbastanza ore utili a terra.",
  },
  "catania-gdansk": {
    emotionalSubtitle:
      "Dal Mediterraneo orientale al Baltico: Danzica sul Motława, clima diverso dalla Sicilia.",
    whyThisRoute:
      "Catania–Gdańsk richiede scalo e tempo totale elevato — confronta sempre con partenze da nord Italia. Gdańsk è architettura portuale e Solidarność; per sabbia baltica aggiungi Sopot in giornata. Non aspettarti temperature o mare simili alla costa catanese: il Baltico è più fresco e la stagione balneare più corta.",
  },
  "catania-wroclaw": {
    emotionalSubtitle:
      "Breslavia da Catania: un'alternativa polacca meno battuta, con scalo dalla Sicilia orientale.",
    whyThisRoute:
      "Da Fontanarossa verso Wrocław serve di solito uno scalo via hub italiano o europeo. Wrocław regala Rynek colorato e atmosfera universitaria — meno affollata di Cracovia in luglio. Ha senso se preferisci questa città a Balice e trovi una coincidenza con margine da CTA.",
  },
  "catania-poznan": {
    emotionalSubtitle:
      "Poznań da Catania: Polonia occidentale raggiungibile da Sicilia orientale con scalo.",
    whyThisRoute:
      "CTA–Poznań è tra le rotte meno dense: preparati a uno scalo e confronta prezzo con durata rispetto a Milano o Roma. Poznań è vivace e fieristica — diversa da Cracovia per carattere e posizione. In alta stagione catanese verifica margine sulle coincidenze: l'aeroporto può essere congestionato.",
  },
};

export function getRouteEditorial(routeId: string): RouteEditorial | null {
  return ROUTE_EDITORIAL[routeId] ?? null;
}
