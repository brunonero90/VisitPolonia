"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Calendar,
  Users,
  Wallet,
  Search,
  Plane,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { destinations } from "@/lib/data/destinations";
import type { ItalianCityId } from "@/lib/data/flight-routes";
import { trackFlightSearch } from "@/lib/analytics";

const departureCities = [
  "Milano",
  "Roma",
  "Bologna",
  "Torino",
  "Venezia",
  "Napoli",
  "Palermo",
  "Bari",
] as const;

const departureToCityId: Record<(typeof departureCities)[number], ItalianCityId> = {
  Milano: "milano",
  Roma: "roma",
  Bologna: "bologna",
  Torino: "milano",
  Venezia: "venezia",
  Napoli: "napoli",
  Palermo: "palermo",
  Bari: "bari",
};

const destinationNames: Record<string, string> = {
  krakow: "Kraków",
  warsaw: "Varsavia",
  gdansk: "Gdańsk",
  wroclaw: "Wrocław",
  poznan: "Poznań",
  zakopane: "Zakopane",
};

export function SearchWidget() {
  const router = useRouter();
  const [departure, setDeparture] = useState<(typeof departureCities)[number]>("Milano");
  const [destination, setDestination] = useState("krakow");
  const [travellers, setTravellers] = useState("2");
  const [budget, setBudget] = useState("500");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cityId = departureToCityId[departure];
    trackFlightSearch(cityId, destination);

    const destName = destinationNames[destination] ?? destination;
    const params = new URLSearchParams({ from: cityId });
    router.push(`/flights?${params.toString()}`);

    const plannerPrompt = [
      `${travellers} viaggiatori`,
      `destinazione ${destName}`,
      budget !== "unlimited" ? `budget fino a €${budget}` : "budget flessibile",
    ].join(", ");

    sessionStorage.setItem("vp-search-planner-hint", plannerPrompt);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="shadow-premium-lg rounded-2xl bg-white p-2 sm:rounded-3xl sm:p-3"
      aria-label="Cerca voli e pianifica il viaggio in Polonia"
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        <div className="group rounded-xl px-4 py-3 transition-colors hover:bg-muted/60 lg:col-span-1">
          <label
            htmlFor="departure"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Plane className="size-3.5" />
            Partenza
          </label>
          <Select
            value={departure}
            onValueChange={(v) => v && setDeparture(v as typeof departure)}
          >
            <SelectTrigger
              id="departure"
              className="mt-1 h-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none focus:ring-0"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {departureCities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="group rounded-xl px-4 py-3 transition-colors hover:bg-muted/60 lg:col-span-1">
          <label
            htmlFor="destination"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <MapPin className="size-3.5" />
            Destinazione
          </label>
          <Select
            value={destination}
            onValueChange={(v) => v && setDestination(v)}
          >
            <SelectTrigger
              id="destination"
              className="mt-1 h-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none focus:ring-0"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((dest) => (
                <SelectItem key={dest.slug} value={dest.slug}>
                  {dest.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="group rounded-xl px-4 py-3 transition-colors hover:bg-muted/60 lg:col-span-1">
          <label
            htmlFor="dates"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Calendar className="size-3.5" />
            Date
          </label>
          <Input
            id="dates"
            type="text"
            placeholder="Aggiungi date"
            className="mt-1 h-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none focus-visible:ring-0"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
          />
        </div>

        <div className="group rounded-xl px-4 py-3 transition-colors hover:bg-muted/60 lg:col-span-1">
          <label
            htmlFor="travellers"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Users className="size-3.5" />
            Viaggiatori
          </label>
          <Select
            value={travellers}
            onValueChange={(v) => v && setTravellers(v)}
          >
            <SelectTrigger
              id="travellers"
              className="mt-1 h-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none focus:ring-0"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4", "5", "6+"].map((n) => (
                <SelectItem key={n} value={n}>
                  {n} {n === "1" ? "viaggiatore" : "viaggiatori"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="group rounded-xl px-4 py-3 transition-colors hover:bg-muted/60 lg:col-span-1">
          <label
            htmlFor="budget"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Wallet className="size-3.5" />
            Budget
          </label>
          <Select value={budget} onValueChange={(v) => v && setBudget(v)}>
            <SelectTrigger
              id="budget"
              className="mt-1 h-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none focus:ring-0"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="300">Fino a €300</SelectItem>
              <SelectItem value="500">Fino a €500</SelectItem>
              <SelectItem value="800">Fino a €800</SelectItem>
              <SelectItem value="1200">Fino a €1.200</SelectItem>
              <SelectItem value="unlimited">Nessun limite</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center p-1 lg:col-span-1">
          <Button
            type="submit"
            className="h-12 w-full rounded-xl bg-polish-red text-white hover:bg-polish-red/90 sm:rounded-2xl lg:h-full"
          >
            <Search className="size-4" />
            <span className="ml-2 font-medium">Cerca voli</span>
          </Button>
        </div>
      </div>
      <p className="px-3 pb-1 pt-2 text-center text-xs text-muted-foreground">
        Prezzi stimati — nessuna prenotazione diretta. Per un itinerario completo
        usa{" "}
        <a href="/trip-designer" className="font-medium text-charcoal underline-offset-2 hover:underline">
          Pianifica il viaggio
        </a>
        .
      </p>
    </form>
  );
}
