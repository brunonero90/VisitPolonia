/**
 * Factual site metrics only — no unverified user counts or ratings.
 */

export interface SiteStat {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  formatThousands?: boolean;
}

export const SITE_STATS: SiteStat[] = [
  { id: "destinations", value: 6, label: "Guide città in italiano" },
  { id: "routes", value: 48, label: "Pagine rotta volo" },
  { id: "tools", value: 2, label: "Strumenti di pianificazione" },
  { id: "legal", value: 4, label: "Pagine legali pubblicate" },
];
