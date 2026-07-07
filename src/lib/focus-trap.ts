export const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

type FocusDirection = "forward" | "backward";

export function getFocusTrapTargetIndex(
  currentIndex: number,
  direction: FocusDirection,
  total: number
) {
  if (total <= 0) return null;
  if (direction === "backward" && currentIndex <= 0) return total - 1;
  if (direction === "forward" && currentIndex >= total - 1) return 0;
  return null;
}

function isFocusableElement(element: HTMLElement) {
  return (
    !element.hidden &&
    element.tabIndex !== -1 &&
    element.getAttribute("aria-hidden") !== "true"
  );
}

export function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isFocusableElement);
}

export function trapFocusInContainer(
  event: KeyboardEvent,
  container: HTMLElement | null
) {
  if (event.key !== "Tab" || !container) return;

  const focusable = getFocusableElements(container);
  if (focusable.length === 0) return;

  const direction: FocusDirection = event.shiftKey ? "backward" : "forward";
  const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
  const targetIndex =
    currentIndex === -1
      ? direction === "backward"
        ? focusable.length - 1
        : 0
      : getFocusTrapTargetIndex(currentIndex, direction, focusable.length);

  if (targetIndex === null) return;

  event.preventDefault();
  focusable[targetIndex]?.focus({ preventScroll: true });
}
