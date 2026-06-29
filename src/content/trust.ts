import {
  BookOpen,
  Bot,
  Eye,
  Flag,
  Heart,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface TrustPillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    icon: Flag,
    title: "Creato da un italiano in Polonia",
    description:
      "Non siamo un'agenzia anonima. VisitPolonia nasce dall'esperienza diretta di chi vive qui, mangia qui e viaggia qui ogni settimana.",
  },
  {
    icon: Shield,
    title: "Consigli indipendenti",
    description:
      "Nessun hotel o compagnia aerea ci paga per essere in cima alla lista. Le destinazioni che promuoviamo sono quelle che consiglieremmo agli amici.",
  },
  {
    icon: Bot,
    title: "Pianificatore + expertise locale",
    description:
      "Il pianificatore viaggio genera itinerari di esempio in pochi secondi. Ogni suggerimento è ancorato a guide verificate e conoscenza del territorio.",
  },
  {
    icon: BookOpen,
    title: "Guide sempre aggiornate",
    description:
      "Prezzi, rotte e consigli pratici vengono rivisti regolarmente. La Polonia cambia in fretta — noi ci adattiamo con lei.",
  },
  {
    icon: Eye,
    title: "Prezzi trasparenti",
    description:
      "Stime chiare, disclaimer sui voli, nessun costo nascosto. Se un prezzo è indicativo, lo diciamo esplicitamente.",
  },
  {
    icon: Heart,
    title: "Pensato per viaggiatori italiani",
    description:
      "Partenze da Milano, Roma, Napoli. Consigli su bagaglio Ryanair, trasferimenti aeroporto e cosa aspettarsi rispetto all'Italia.",
  },
];

export interface FeaturedSlot {
  id: string;
  category: "newspaper" | "blog" | "tv" | "youtube";
  label: string;
  placeholder: boolean;
}

export const FEATURED_SLOTS: FeaturedSlot[] = [
  { id: "press-1", category: "newspaper", label: "Stampa nazionale", placeholder: true },
  { id: "blog-1", category: "blog", label: "Blog di viaggio", placeholder: true },
  { id: "tv-1", category: "tv", label: "Televisione", placeholder: true },
  { id: "yt-1", category: "youtube", label: "Creator YouTube", placeholder: true },
  { id: "blog-2", category: "blog", label: "Blog di viaggi", placeholder: true },
  { id: "press-2", category: "newspaper", label: "Testata online", placeholder: true },
];

export interface CommunityChannel {
  id: string;
  name: string;
  handle: string;
  href: string;
  description: string;
  color: string;
}

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@visitpolonia",
    href: "https://instagram.com/visitpolonia",
    description: "Foto, reel e storie dalla Polonia ogni giorno.",
    color: "from-pink-500/20 to-purple-500/20",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@visitpolonia",
    href: "https://tiktok.com/@visitpolonia",
    description: "Itinerari in 60 secondi e segreti locali.",
    color: "from-charcoal/10 to-charcoal/5",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "VisitPolonia",
    href: "https://youtube.com/@visitpolonia",
    description: "Guide video, vlog e confronti città per città.",
    color: "from-red-500/15 to-red-500/5",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    handle: "VisitPolonia",
    href: "https://pinterest.com/visitpolonia",
    description: "Board ispirazionali per ogni stagione.",
    color: "from-polish-red/15 to-polish-red/5",
  },
  {
    id: "newsletter",
    name: "Newsletter",
    handle: "Newsletter",
    href: "#newsletter",
    description: "Consigli di viaggio e rotte convenienti — iscriviti per aggiornamenti editoriali quando disponibili.",
    color: "from-gold/20 to-gold/5",
  },
];

export const TRUST_STORY = {
  headline: "Perché fidarsi di VisitPolonia",
  subheadline:
    "Non siamo un comparatore generico. Siamo il portale che un italiano in Polonia avrebbe voluto trovare anni fa.",
  founderNote:
    "VisitPolonia è nato da una domanda semplice: perché così pochi italiani conoscono quanto è bella la Polonia? La risposta non era la distanza — era l'informazione. Guide scritte per altri mercati, prezzi opachi, zero contesto per chi parte da Roma o Milano. Abbiamo costruito quello che mancava.",
};
