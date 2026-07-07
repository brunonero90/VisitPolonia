"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InterestChips } from "@/components/trip-designer/interest-chips";
import { TripStep, OptionCard } from "@/components/trip-designer/trip-step";
import { GenerationLoader } from "@/components/trip-designer/generation-loader";
import { ItineraryResult } from "@/components/trip-designer/itinerary-result";
import { itineraryService } from "@/server/services";
import { trackTripPlanner } from "@/lib/analytics";
import {
  travellerOptions,
  durationOptions,
  datePreferences,
  budgetOptions,
  interestOptions,
  travelStyleOptions,
  defaultTripForm,
  type TripFormState,
} from "@/lib/data/trip-options";
import type { GeneratedItinerary } from "@/lib/data/mock-itinerary";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { parsePromptToForm } from "@/lib/parse-prompt";
import {
  getPlannerBackActionLabel,
  getPlannerPrimaryActionLabel,
} from "@/lib/form-conversion";
import {
  getPlannerHandoffNotice,
  getPlannerHandoffStatusLabel,
} from "@/lib/planner-handoff";

const TOTAL_STEPS = 5;

interface TripFormProps {
  initialPrompt?: string;
}

type ViewState = "form" | "loading" | "result" | "error";

export function TripForm({ initialPrompt = "" }: TripFormProps) {
  const handoffNotice = getPlannerHandoffNotice(initialPrompt);
  const [view, setView] = useState<ViewState>("form");
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<TripFormState>(() => ({
    ...defaultTripForm,
    ...parsePromptToForm(initialPrompt),
    prompt: initialPrompt,
  }));
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [generationError, setGenerationError] = useState("");

  const updateForm = useCallback(
    (patch: Partial<TripFormState>) => {
      setForm((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const handleGenerate = () => {
    trackTripPlanner(step);
    setGenerationError("");
    setView("loading");
  };

  const handleLoadingComplete = useCallback(async () => {
    try {
      const result = await itineraryService.generateFromForm(form);
      setItinerary(result);
      setView("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setGenerationError(
        "Non siamo riusciti a creare l'itinerario. Controlla le scelte o riprova tra poco."
      );
      setView("error");
    }
  }, [form]);

  const handleEditRequest = () => {
    setGenerationError("");
    setView("form");
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return form.travellerId.length > 0;
      case 2:
        return form.duration.length > 0;
      case 3:
        return form.budget.length > 0;
      case 4:
        return form.interests.length > 0;
      case 5:
        return form.travelStyle.length > 0;
      default:
        return true;
    }
  };

  if (view === "loading") {
    return (
      <GenerationLoader onComplete={handleLoadingComplete} durationMs={3000} />
    );
  }

  if (view === "result" && itinerary) {
    return <ItineraryResult itinerary={itinerary} form={form} />;
  }

  if (view === "error") {
    return (
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-amber-500/30 bg-white p-6 text-center shadow-premium md:p-8">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-amber-500/10">
            <AlertCircle className="size-6 text-amber-600" aria-hidden />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-semibold text-charcoal">
            Itinerario non generato
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground" role="alert">
            {generationError}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={handleGenerate}
              aria-label="Riprova a generare l'itinerario"
              className="rounded-full bg-gold text-charcoal hover:bg-gold/90"
            >
              <Sparkles className="size-4" aria-hidden />
              Riprova
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleEditRequest}
              aria-label="Modifica le risposte del pianificatore"
              className="rounded-full"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Modifica risposte
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        {handoffNotice && (
          <div
            className="mb-6 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm leading-relaxed text-charcoal"
            role="status"
            aria-label={getPlannerHandoffStatusLabel()}
          >
            {handoffNotice}
          </div>
        )}

        {/* Progress bar */}
        <div
          className="mb-10 flex gap-1.5"
          role="progressbar"
          aria-label={`Passo ${step} di ${TOTAL_STEPS} del pianificatore`}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step}
        >
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className="h-1 flex-1 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-gold transition-all duration-500"
                style={{ width: i < step ? "100%" : i === step - 1 ? "50%" : "0%" }}
              />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <TripStep
              key="step-1"
              step={1}
              totalSteps={TOTAL_STEPS}
              title="Chi viaggia?"
              description="Seleziona la composizione del tuo gruppo."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {travellerOptions.map((opt) => (
                  <OptionCard
                    key={opt.id}
                    label={opt.label}
                    selected={form.travellerId === opt.id}
                    onClick={() =>
                      updateForm({
                        travellerId: opt.id,
                        adults: opt.adults,
                        children: opt.children,
                      })
                    }
                  />
                ))}
              </div>
              {form.travellerId === "custom" && (
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adults" className="text-sm text-muted-foreground">
                      Adulti
                    </label>
                    <Input
                      id="adults"
                      type="number"
                      min={1}
                      max={10}
                      value={form.adults}
                      onChange={(e) =>
                        updateForm({ adults: parseInt(e.target.value, 10) || 1 })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="children" className="text-sm text-muted-foreground">
                      Bambini
                    </label>
                    <Input
                      id="children"
                      type="number"
                      min={0}
                      max={8}
                      value={form.children}
                      onChange={(e) =>
                        updateForm({
                          children: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              )}
            </TripStep>
          )}

          {step === 2 && (
            <TripStep
              key="step-2"
              step={2}
              totalSteps={TOTAL_STEPS}
              title="Quando e per quanto?"
              description="Durata del viaggio e periodo preferito."
            >
              <div className="space-y-4">
                <div>
                  <p className="mb-3 text-sm font-medium text-charcoal">
                    Durata
                  </p>
                  <div className="grid gap-3">
                    {durationOptions.map((opt) => (
                      <OptionCard
                        key={opt.id}
                        label={opt.label}
                        selected={form.duration === opt.id}
                        onClick={() => updateForm({ duration: opt.id })}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-charcoal">
                    Periodo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {datePreferences.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateForm({ datePreference: opt.id })}
                        aria-pressed={form.datePreference === opt.id}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                          form.datePreference === opt.id
                            ? "border-gold bg-gold/10 text-charcoal"
                            : "border-border bg-white text-muted-foreground hover:border-gold/40"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </TripStep>
          )}

          {step === 3 && (
            <TripStep
              key="step-3"
              step={3}
              totalSteps={TOTAL_STEPS}
              title="Qual è il tuo budget?"
              description="Budget totale indicativo per tutto il viaggio."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {budgetOptions.map((opt) => (
                  <OptionCard
                    key={opt.id}
                    label={opt.label}
                    selected={form.budget === opt.id}
                    onClick={() => updateForm({ budget: opt.id })}
                  />
                ))}
              </div>
            </TripStep>
          )}

          {step === 4 && (
            <TripStep
              key="step-4"
              step={4}
              totalSteps={TOTAL_STEPS}
              title="Cosa ti interessa?"
              description="Seleziona tutto ciò che ti ispira."
            >
              <InterestChips
                options={interestOptions}
                selected={form.interests}
                onChange={(interests) => updateForm({ interests })}
              />
            </TripStep>
          )}

          {step === 5 && (
            <TripStep
              key="step-5"
              step={5}
              totalSteps={TOTAL_STEPS}
              title="Come preferisci viaggiare?"
              description="Stile di viaggio e dettagli aggiuntivi."
            >
              <div className="grid gap-3">
                {travelStyleOptions.map((opt) => (
                  <OptionCard
                    key={opt.id}
                    label={opt.label}
                    selected={form.travelStyle === opt.id}
                    onClick={() => updateForm({ travelStyle: opt.id })}
                  />
                ))}
              </div>

              <div className="mt-8">
                <label
                  htmlFor="prompt"
                  className="text-sm font-medium text-charcoal"
                >
                  Descrivi il viaggio che sogni...
                </label>
                <textarea
                  id="prompt"
                  rows={4}
                  value={form.prompt}
                  onChange={(e) => updateForm({ prompt: e.target.value })}
                  placeholder="Es. Vorremmo un viaggio tranquillo con bambini, buon cibo e qualche giorno in montagna..."
                  className="mt-2 w-full resize-none rounded-xl border border-border bg-white px-4 py-3 text-sm leading-relaxed text-charcoal placeholder:text-muted-foreground focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
                  aria-describedby="trip-prompt-help"
                />
                <p id="trip-prompt-help" className="mt-2 text-xs text-muted-foreground">
                  Opzionale: aggiungi esigenze, ritmo o tappe da evitare.
                </p>
              </div>
            </TripStep>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            aria-label={getPlannerBackActionLabel(step)}
            className="rounded-full"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Indietro
          </Button>

          {step < TOTAL_STEPS ? (
            <Button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              aria-label={getPlannerPrimaryActionLabel({
                step,
                totalSteps: TOTAL_STEPS,
                canProceed: canProceed(),
              })}
              className="rounded-full bg-charcoal hover:bg-charcoal/90"
            >
              Avanti
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleGenerate}
              disabled={!canProceed()}
              aria-label={getPlannerPrimaryActionLabel({
                step,
                totalSteps: TOTAL_STEPS,
                canProceed: canProceed(),
              })}
              className="cta-glow rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            >
              <Sparkles className="size-4" aria-hidden />
              Genera itinerario
            </Button>
          )}
        </div>
      </div>
    </Container>
  );
}
