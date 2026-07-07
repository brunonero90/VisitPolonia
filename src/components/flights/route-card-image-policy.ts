export const ROUTE_CARD_IMAGE_SIZES =
  "(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(50vw - 48px), 360px";

export function getRouteCardImagePolicy(priority = false) {
  return priority
    ? { priority: true, loading: undefined }
    : { priority: false, loading: "lazy" as const };
}
