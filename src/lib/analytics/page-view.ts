export function shouldTrackPageView(
  lastTrackedPath: string | null,
  nextPath: string
): boolean {
  return lastTrackedPath !== nextPath;
}
