export interface ComparisonFaqItem {
  question: string;
  answer: string;
}

export function getComparisonFaqPageJsonLd(items: ComparisonFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export const poloniaVsCroaziaFaq = [
  {
    question: "Conviene la Polonia o la Croazia per il mare?",
    answer:
      "La Croazia ha un vantaggio evidente sul mare: acque dell'Adriatico, isole e baie accessibili in barca. Per una vacanza balneare classica è la scelta naturale. La Polonia offre costa baltica a Danzica e Sopot — più fresca e meno «caribe» — e compensa con laghi, montagne e città d'arte. Nessuno dei due è migliore in assoluto: dipende se cerchi spiaggia o trekking e storia urbana.",
  },
  {
    question: "Quale costa meno, Polonia o Croazia?",
    answer:
      "In generale la Polonia resta leggermente più economica su alloggi, cibo e trasporti urbani, soprattutto fuori dall'alta stagione croata costiera. Il litorale adriatico in agosto può avvicinarsi ai prezzi italiani per le sistemazioni fronte mare. La Croazia può essere conveniente fuori stagione (maggio, giugno, settembre) o nell'entroterra.",
  },
  {
    question: "Polonia o Croazia per città e cultura?",
    answer:
      "La Polonia offre Cracovia, Varsavia e Danzica con musei e musica forti e meno affollamento estivo rispetto agli hotspot croati. La Croazia eccelle con Spalato e Dubrovnik e un'atmosfera mediterranea immediata. Se cerchi Europa centrale — mercatini, storia polacca ed ebraica — la Polonia è più ricca di angoli; se cerchi feeling da Sud d'Europa con pietra calda, la Croazia costiera vince sul carattere.",
  },
  {
    question: "Ci sono voli low-cost dall'Italia verso Polonia e Croazia?",
    answer:
      "Sì, entrambe sono ben collegate. La Polonia ha rotte frequenti da Milano, Roma, Bologna e Venezia verso Cracovia, Varsavia e Danzica. La Croazia è servita da Spalato, Dubrovnik e Zagabria — ottime in estate, a volte meno convenienti o meno frequenti in bassa stagione. Dal sud Italia entrambe possono richiedere scali: confronta durata totale e orari, non solo il prezzo del biglietto.",
  },
  {
    question: "Polonia o Croazia: come scegliere?",
    answer:
      "Scegli la Polonia se vuoi spendere meno in città, ami storia centroeuropea, mercatini natalizi, birra artigianale o escursioni senza code da crociera. Scegli la Croazia se la priorità è il mare Adriatico, le isole e la vita estiva sul lungomare. Molti italiani visitano entrambi in anni diversi — non è una scelta definitiva.",
  },
] satisfies ComparisonFaqItem[];

export const poloniaVsPragaFaq = [
  {
    question: "Polonia o Praga per un weekend?",
    answer:
      "Se hai solo un weekend e vuoi massimizzare l'effetto «wow» urbano compatto, Praga è difficile da battere: Old Town, Ponte Carlo e il castello si girano a piedi in 2–3 giorni intensi. Cracovia compete con Praga per fascino medievale, ma un weekend in Polonia di solito significa concentrarsi su una destinazione. Per un city break denso e fotogenico, Praga ha il vantaggio; per chi cerca qualcosa di leggermente meno affollato in alta stagione, Cracovia è un'ottima alternativa.",
  },
  {
    question: "Praga o Polonia: quale costa meno?",
    answer:
      "Praga resta conveniente per un city break — birra, cena e hotel in centro possono costare meno che in molte città italiane, soprattutto fuori dai weekend di ponti europei. In Polonia i prezzi sono simili o leggermente inferiori su molte voci, con vantaggio se visiti più città nello stesso viaggio grazie a treni efficienti e hotel fuori dal centro storico.",
  },
  {
    question: "Meglio una sola città o più destinazioni in Polonia?",
    answer:
      "Praga è una meta compatta in sé. La Polonia offre Cracovia, Varsavia, Danzica, Breslavia e Poznań con prospettive diverse che Praga da sola non copre. Se vuoi un itinerario di una settimana senza ripetere la stessa atmosfera, la Polonia è più ricca; se hai 2–4 giorni e non esci dalla città, Praga basta da sola.",
  },
  {
    question: "Praga o Polonia per natura ed escursioni?",
    answer:
      "Praga è una metropoli fluviale — escursioni naturali richiedono uscire dalla città (Karlštejn, Bohemian Switzerland). La Polonia integra Tatra, Masuria e costa baltica nel viaggio senza cambiare paese. Praga per puro urban sightseeing; Polonia se vuoi alternare città d'arte e paesaggio.",
  },
  {
    question: "Voli dall'Italia: Praga o Polonia?",
    answer:
      "Praga (PRG) è ben servita da Milano, Roma, Bologna e Venezia con low-cost e voli di linea. La Polonia ha più aeroporti di destinazione con frequenze alte verso Cracovia e Varsavia. Confronta durata totale e aeroporto di arrivo — PRG vs KRK o WAW non sono offerte identiche, soprattutto dal sud Italia.",
  },
] satisfies ComparisonFaqItem[];

export const poloniaVsBudapestFaq = [
  {
    question: "Meglio Budapest o Polonia per le terme?",
    answer:
      "Budapest è famosa per Széchenyi, Gellért e i bagni storici — un'esperienza unica in Europa centrale, difficile da replicare. La Polonia ha terme minori in alcune regioni, ma non al livello culturale di Budapest. Se le terme sono la priorità, Budapest vince. Se cerchi varietà geografica con città d'arte, montagne e mare baltico, la Polonia compensa in altro modo.",
  },
  {
    question: "Budapest o Polonia per un weekend?",
    answer:
      "Budapest vince come city break compatto: castello, Parlamento sul Danubio, terme e ruin bar si girano in 2–4 giorni intensi. Se hai un weekend e vuoi terme incluse con effetto «wow» urbano, Budapest è difficile da battere. La Polonia si distingue su itinerari più lunghi con più città.",
  },
  {
    question: "Quale offre più varietà, Budapest o la Polonia?",
    answer:
      "Budapest è una capitale doppia sul Danubio — una meta intensa e compatta. La Polonia è un paese intero: Cracovia, Varsavia, Danzica, montagne e costa baltica. Per varietà geografica e più destinazioni in un solo viaggio, la Polonia è più ricca.",
  },
  {
    question: "Budapest o Polonia: differenze di costo?",
    answer:
      "Budapest resta conveniente per cene, birra e hotel fuori dal massimo dei weekend, soprattutto evitando i ristoranti turistici di Váci utca. In Polonia i prezzi sono simili o leggermente inferiori, soprattutto fuori da Cracovia in alta stagione. Il vantaggio polacco emerge visitando più città nello stesso viaggio.",
  },
  {
    question: "Voli low-cost dall'Italia: Budapest o Polonia?",
    answer:
      "Budapest (BUD) è ben servita da Milano, Roma, Bologna e Venezia, spesso comparabile a Cracovia o Varsavia. La Polonia ha più aeroporti di destinazione e frequenze flessibili. Dal sud Italia confronta sempre scali, durata totale e aeroporto di arrivo — BUD vs KRK o WAW non sono offerte identiche.",
  },
] satisfies ComparisonFaqItem[];
