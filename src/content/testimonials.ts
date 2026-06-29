export interface Testimonial {
  id: string;
  /** Believable profile label — illustrative examples, not verified reviews */
  profile: string;
  detail: string;
  initials: string;
  rating: number;
  text: string;
  destination: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    profile: "Coppia da Milano",
    detail: "Weekend a Kraków · maggio 2025",
    initials: "CM",
    rating: 5,
    text: "Volo da Orio a €34 a testa, hotel in piazza a €89 a notte. La cena con pierogi e vino costava meno di un aperitivo in Brera. Ci siamo chiesti perché non ci fossimo mossi prima.",
    destination: "Kraków",
  },
  {
    id: "2",
    profile: "Famiglia da Bari",
    detail: "Settimana a Gdańsk e Sopot · luglio 2025",
    initials: "FB",
    rating: 5,
    text: "Con due bambini sotto i 10 anni avevamo paura dello scalo. VisitPolonia ci ha indicato il volo migliore da Napoli e un appartamento vicino alla spiaggia. I bambini ancora chiedono del molo di Sopot.",
    destination: "Gdańsk",
  },
  {
    id: "3",
    profile: "Viaggiatrice sola da Bologna",
    detail: "4 giorni a Varsavia · settembre 2025",
    initials: "VB",
    rating: 5,
    text: "Da sola, prima volta in Polonia. Le guide su trasferimenti e quartieri mi hanno fatto risparmiare tempo e ansia. Praga (il quartiere, non la città!) di notte è stata la scoperta del viaggio.",
    destination: "Varsavia",
  },
  {
    id: "4",
    profile: "Gruppo di amici da Napoli",
    detail: "Capodanno a Wrocław · dicembre 2025",
    initials: "GN",
    rating: 5,
    text: "Mercatino illuminato, birra artigianale a €3 e caccia ai gnomi per tutto il centro. Abbiamo speso meno di un weekend a Vienna e ci siamo divertiti il doppio.",
    destination: "Wrocław",
  },
  {
    id: "5",
    profile: "Coppia da Torino",
    detail: "Sci a Zakopane · gennaio 2026",
    initials: "CT",
    rating: 5,
    text: "Funivia su Kasprowy, terme Bukovina con vista sulle cime e oscypek al tramonto. Il pianificatore ci ha aiutato a organizzare un itinerario di 5 giorni che non avremmo saputo costruire da soli.",
    destination: "Zakopane",
  },
  {
    id: "6",
    profile: "Famiglia da Roma",
    detail: "Pasqua a Poznań · aprile 2025",
    initials: "FR",
    rating: 5,
    text: "I capretti meccanici del municipio hanno conquistato i ragazzi, noi abbiamo adorato i prezzi dei ristoranti. Da Fiumicino volo diretto sotto i €50 — difficile trovare di meglio in Europa.",
    destination: "Poznań",
  },
];
