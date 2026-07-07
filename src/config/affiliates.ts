export const AFFILIATE_DISCLAIMER =
  "Link affiliato: apri un partner esterno. VisitPolonia non vende biglietti; prezzo invariato per te.";

export const skyscannerAffiliate = {
  market: "it-IT",
  affiliateId:
    process.env.SKYSCANNER_AFFILIATE_ID ??
    process.env.NEXT_PUBLIC_SKYSCANNER_AFFILIATE_ID ??
    "",
} as const;
