#!/usr/bin/env node
/**
 * Founder revenue-readiness env checker (SPRINT-0025).
 * Loads `.env.local` then `.env` from repo root (does not override existing process.env).
 * Prints variable NAMES only — never secret values.
 *
 * Usage: npm run check:founder-env
 * Exit 0 when all P0 vars present; exit 1 with missing list otherwise.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const P0_CHECKS = [
  { name: "NEXT_PUBLIC_GA_MEASUREMENT_ID" },
  { name: "BREVO_API_KEY" },
  { name: "BREVO_LIST_ID" },
  {
    name: "SKYSCANNER_AFFILIATE_ID",
    altNames: ["NEXT_PUBLIC_SKYSCANNER_AFFILIATE_ID"],
  },
];

function loadEnvFile(filename) {
  const filePath = path.join(ROOT, filename);
  if (!fs.existsSync(filePath)) return false;

  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;

    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }

  return true;
}

function isPresent(name) {
  const value = process.env[name];
  return value !== undefined && value !== null && String(value).trim() !== "";
}

function checkVar({ name, altNames = [] }) {
  if (isPresent(name)) return { name, ok: true };
  for (const alt of altNames) {
    if (isPresent(alt)) return { name, ok: true, via: alt };
  }
  return { name, ok: false };
}

function pad(str, len) {
  return str.length >= len ? str : str + " ".repeat(len - str.length);
}

const loadedLocal = loadEnvFile(".env.local");
const loadedEnv = loadEnvFile(".env");

console.log("Founder env checklist\n");

if (loadedLocal) {
  console.log("Loaded .env.local (values not printed)");
} else {
  console.log(
    "No .env.local found — checking process.env only (set vars in hosting dashboard or create .env.local)",
  );
}
if (loadedEnv) {
  console.log("Loaded .env");
}
console.log("");

const results = P0_CHECKS.map(checkVar);
const missing = results.filter((r) => !r.ok);

const nameWidth = Math.max(
  ...results.map((r) => r.name.length),
  "Variable".length,
);

console.log(`${pad("Variable", nameWidth)}  Status`);
console.log(`${"-".repeat(nameWidth)}  ------`);

for (const result of results) {
  const status = result.ok
    ? result.via
      ? "✅ present (via " + result.via + ")"
      : "✅ present"
    : "❌ missing";
  console.log(`${pad(result.name, nameWidth)}  ${status}`);
}

const warnings = [];

if (
  process.env.NEXT_PUBLIC_LIVE_NEWSLETTER === "true" &&
  !isPresent("BREVO_API_KEY")
) {
  warnings.push(
    "NEXT_PUBLIC_LIVE_NEWSLETTER=true but BREVO_API_KEY is missing — newsletter will fail at runtime",
  );
}

if (
  process.env.NEXT_PUBLIC_LIVE_NEWSLETTER === "true" &&
  isPresent("BREVO_API_KEY") &&
  !isPresent("BREVO_LIST_ID")
) {
  warnings.push(
    "NEXT_PUBLIC_LIVE_NEWSLETTER=true but BREVO_LIST_ID is missing — Brevo subscribe will fail",
  );
}

if (warnings.length > 0) {
  console.log("\nWarnings:");
  for (const warning of warnings) {
    console.log(`  ⚠ ${warning}`);
  }
}

console.log("");

if (missing.length > 0) {
  console.log(
    `Founder env check FAILED — ${missing.length} required variable(s) missing:`,
  );
  for (const { name } of missing) {
    console.log(`  - ${name}`);
  }
  console.log("\nSee management/runbooks/founder-activation.md for setup steps.");
  process.exit(1);
}

console.log("Founder env check PASSED — all required variables are set.");
console.log(
  "Next: follow management/runbooks/founder-activation.md (Brevo automations, GA4 verify, Skyscanner click test, deploy).",
);
