export const MOBILE_NAV_ID = "mobile-navigation";

export function getMobileMenuButtonLabel(isOpen: boolean) {
  return isOpen ? "Chiudi menu" : "Apri menu";
}

export function shouldCloseMobileMenuOnKey(key: string) {
  return key === "Escape";
}
