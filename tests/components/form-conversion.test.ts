import { describe, expect, it } from "vitest";
import {
  getEmailSubmitLabel,
  getPlannerBackActionLabel,
  getPlannerPrimaryActionLabel,
} from "@/lib/form-conversion";

describe("form conversion semantics", () => {
  it("explains why a planner step cannot continue", () => {
    expect(
      getPlannerPrimaryActionLabel({
        step: 2,
        totalSteps: 5,
        canProceed: false,
      })
    ).toBe("Completa il passo 2 per continuare");
  });

  it("labels planner forward and final actions with context", () => {
    expect(
      getPlannerPrimaryActionLabel({
        step: 4,
        totalSteps: 5,
        canProceed: true,
      })
    ).toBe("Vai al passo 5 di 5");

    expect(
      getPlannerPrimaryActionLabel({
        step: 5,
        totalSteps: 5,
        canProceed: true,
      })
    ).toBe("Genera itinerario con le risposte selezionate");
  });

  it("labels planner back actions without guessing state", () => {
    expect(getPlannerBackActionLabel(1)).toBe("Sei gia al primo passo");
    expect(getPlannerBackActionLabel(3)).toBe("Torna al passo 2");
  });

  it("personalizes email submit actions when an address is present", () => {
    expect(
      getEmailSubmitLabel({
        email: " bruno@example.com ",
        isSubmitting: false,
        action: "Invio riepilogo stima",
        emptyLabel: "Inserisci email per ricevere la stima",
      })
    ).toBe("Invio riepilogo stima per bruno@example.com");
  });

  it("keeps email submit labels useful while idle and loading", () => {
    expect(
      getEmailSubmitLabel({
        email: "",
        isSubmitting: false,
        action: "Invio iscrizione newsletter",
        emptyLabel: "Inserisci email per ricevere aggiornamenti VisitPolonia",
      })
    ).toBe("Inserisci email per ricevere aggiornamenti VisitPolonia");

    expect(
      getEmailSubmitLabel({
        email: "bruno@example.com",
        isSubmitting: true,
        action: "Invio iscrizione newsletter",
        emptyLabel: "Inserisci email per ricevere aggiornamenti VisitPolonia",
      })
    ).toBe("Invio iscrizione newsletter in corso");
  });
});
