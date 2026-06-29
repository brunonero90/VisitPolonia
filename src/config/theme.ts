import { brand } from "./brand";

/** Design tokens — mirrors Tailwind theme in globals.css */
export const theme = {
  colors: brand.accent,
  fonts: brand.fonts,
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  shadows: {
    premium: "0 4px 24px -4px oklch(0.22 0.01 260 / 0.08)",
    premiumLg: "0 8px 40px -8px oklch(0.22 0.01 260 / 0.12)",
  },
} as const;
