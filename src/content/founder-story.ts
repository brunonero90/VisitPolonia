import { siteSettings } from "@/config/site";

export const founderStory = {
  title: "Chi siamo",
  description:
    "La storia di VisitPolonia: un portale editoriale in italiano per scoprire la Polonia con onestà, senza prenotazioni false né statistiche inventate.",
  sections: [
    {
      id: "why",
      title: "Perché esiste VisitPolonia",
      paragraphs: [
        "VisitPolonia nasce da una domanda semplice: perché così pochi italiani considerano la Polonia per un weekend o una vacanza? Non è la distanza — sono voli economici da Milano, Roma e altre città. È l'informazione: guide pensate per altri mercati, prezzi poco chiari, zero contesto per chi parte da Capodichino o da Orio al Serio.",
        "Abbiamo costruito quello che avremmo voluto trovare anni fa: guide in italiano, stime di volo oneste, consigli pratici su bagaglio low-cost, trasferimenti aeroporto e quartieri da esplorare. Non siamo un'agenzia di viaggio. Siamo un progetto editoriale con radici italiane e vita quotidiana in Polonia.",
      ],
    },
    {
      id: "founder",
      title: "Chi scrive",
      paragraphs: [
        "VisitPolonia è curato da un italiano che vive in Polonia — non da un team anonimo dietro un comparatore generico. Conosciamo le stagioni, i mercatini, le birrerie di Cracovia e i tram di Varsavia perché li usiamo, non perché li abbiamo letti su una brochure.",
        "Non pubblichiamo foto stock di «team sorridenti» né numeri di utenti che non possiamo verificare. Preferiamo dire chi siamo con chiarezza piuttosto che sembrare più grandi di quanto siamo.",
      ],
    },
    {
      id: "money",
      title: "Come guadagna il sito",
      paragraphs: [
        "VisitPolonia può ricevere commissioni quando clicchi su link affiliati — ad esempio verso Skyscanner per cercare voli. Il prezzo per te non cambia; l'affiliate ci aiuta a mantenere guide gratuite in italiano.",
        "Non vendiamo pacchetti, non gestiamo prenotazioni hotel e non accettiamo pagamenti per mettere una destinazione in cima alle liste. Se un consiglio compare sul sito, è perché lo riteniamo utile — non perché qualcuno ci ha pagato.",
        "Quando una funzione è in modalità demo (stime di volo, newsletter, pianificatore), lo indichiamo con badge visibili. Nessuna sorpresa al momento del click.",
      ],
    },
    {
      id: "standards",
      title: "Standard editoriali",
      paragraphs: [
        "I prezzi dei voli sono stime editoriali basate su stagionalità tipica — non quotazioni in tempo reale. Ogni pagina rotta include disclaimer; il calcolatore di budget mostra fasce indicative, non preventivi.",
        "Le testimonianze in homepage sono scenari illustrativi, non recensioni certificate. I numeri in homepage riguardano solo contenuti pubblicati (destinazioni, rotte), non utenti inventati.",
        "Aggiorniamo guide e rotte quando cambiano compagnie aeree, orari o contesto locale. La Polonia evolve in fretta; preferiamo correggere piuttosto che lasciare informazioni obsolete.",
      ],
    },
    {
      id: "contact",
      title: "Contatti e note legali",
      paragraphs: [
        `Per domande editoriali o segnalazioni: ${siteSettings.contactEmail}. Sede editoriale: ${siteSettings.contactLocation}.`,
        "Per il trattamento dei dati personali, cookie e termini d'uso consulta le pagine legali collegate in fondo a ogni pagina.",
      ],
    },
  ],
  links: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Termini di servizio" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/gdpr", label: "Informativa GDPR" },
  ],
} as const;
