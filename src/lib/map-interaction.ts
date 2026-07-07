export function isMapMarkerActivationKey(key: string) {
  return key === "Enter" || key === " ";
}

export function getMapCityMarkerLabel(cityName: string, isSelected: boolean) {
  return isSelected
    ? `${cityName}. Dettagli aperti. Premi Invio o Spazio per chiudere.`
    : `${cityName}. Premi Invio o Spazio per mostrare dettagli.`;
}

export function getMapCityCloseLabel(cityName: string) {
  return `Chiudi dettagli ${cityName}`;
}
