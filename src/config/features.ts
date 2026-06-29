/**
 * Feature flags — flip to true when live integrations are ready.
 * UI and services should branch on these flags, not hard-coded checks.
 */
export const featureFlags = {
  LIVE_FLIGHTS: false,
  LIVE_HOTELS: false,
  LIVE_AI: false,
  LIVE_SEARCH: false,
  LIVE_NEWSLETTER: process.env.NEXT_PUBLIC_LIVE_NEWSLETTER === "true",
  BLOG: false,
  COMMUNITY: false,
  AUTH: false,
} as const;

export type FeatureFlag = keyof typeof featureFlags;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return featureFlags[flag];
}
