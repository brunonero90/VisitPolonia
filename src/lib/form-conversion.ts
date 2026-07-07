interface PlannerActionLabelInput {
  step: number;
  totalSteps: number;
  canProceed: boolean;
}

interface EmailSubmitLabelInput {
  email: string;
  isSubmitting: boolean;
  action: string;
  emptyLabel: string;
}

export function getPlannerPrimaryActionLabel({
  step,
  totalSteps,
  canProceed,
}: PlannerActionLabelInput) {
  const safeStep = Math.min(Math.max(step, 1), totalSteps);

  if (safeStep >= totalSteps) {
    return canProceed
      ? "Genera itinerario con le risposte selezionate"
      : "Completa il passo finale per generare l'itinerario";
  }

  return canProceed
    ? `Vai al passo ${safeStep + 1} di ${totalSteps}`
    : `Completa il passo ${safeStep} per continuare`;
}

export function getPlannerBackActionLabel(step: number) {
  if (step <= 1) {
    return "Sei gia al primo passo";
  }

  return `Torna al passo ${step - 1}`;
}

export function getEmailSubmitLabel({
  email,
  isSubmitting,
  action,
  emptyLabel,
}: EmailSubmitLabelInput) {
  if (isSubmitting) {
    return `${action} in corso`;
  }

  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return emptyLabel;
  }

  return `${action} per ${trimmedEmail}`;
}
