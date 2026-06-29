import type { TripFormState } from "@/lib/data/trip-options";
import { defaultTripForm } from "@/lib/data/trip-options";

/** Maps free-text prompt to form defaults — mock intelligence, no API */
export function parsePromptToForm(prompt: string): Partial<TripFormState> {
  const p = prompt.toLowerCase();
  const patch: Partial<TripFormState> = { prompt };

  if (p.includes("famiglia") || p.includes("bambin")) {
    patch.travellerId = "family";
    patch.adults = 2;
    patch.children = 2;
    patch.interests = ["family", "food"];
  }

  if (p.includes("romantic") || p.includes("coppia") || p.includes("weekend")) {
    patch.travellerId = "couple";
    patch.adults = 2;
    patch.children = 0;
    patch.interests = ["romantic", "food"];
    patch.travelStyle = "relaxed";
    if (p.includes("weekend")) patch.duration = "3";
  }

  if (p.includes("natale") || p.includes("mercatin")) {
    patch.interests = [...(patch.interests ?? []), "christmas"];
    patch.datePreference = "winter";
  }

  if (p.includes("natura") || p.includes("montagn")) {
    patch.interests = [...(patch.interests ?? defaultTripForm.interests), "nature"];
    patch.travelStyle = "balanced";
  }

  if (p.includes("cibo") || p.includes("mangiare") || p.includes("gastronom")) {
    patch.interests = [...(patch.interests ?? defaultTripForm.interests), "food"];
  }

  const budgetMatch = p.match(/€\s*([\d.]+)/);
  if (budgetMatch) {
    const amount = parseInt(budgetMatch[1].replace(".", ""), 10);
    if (amount <= 500) patch.budget = "500";
    else if (amount <= 800) patch.budget = "800";
    else if (amount <= 1200) patch.budget = "1200";
    else if (amount <= 2000) patch.budget = "2000";
    else if (amount <= 3000) patch.budget = "3000";
    else patch.budget = "unlimited";
  }

  if (patch.interests) {
    patch.interests = [...new Set(patch.interests)];
  }

  return patch;
}
