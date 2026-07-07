#!/usr/bin/env node
/**
 * Shared helpers for SPRINT-0016 trust validators.
 */

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const PORT = process.env.TRUST_PORT ?? process.env.SMOKE_PORT ?? "3010";
export const BASE =
  process.env.TRUST_BASE_URL ?? process.env.SMOKE_BASE_URL ?? `http://127.0.0.1:${PORT}`;
export const OWN_SERVER = !(
  process.env.TRUST_BASE_URL ?? process.env.SMOKE_BASE_URL
);

function readSrc(relativePath) {
  return readFileSync(join(ROOT, relativePath), "utf8");
}

function parseIdNamePairs(sectionBody) {
  const pairs = [];
  const blocks = sectionBody.split(/\{\s*/).slice(1);
  for (const block of blocks) {
    const id = block.match(/id:\s*"([^"]+)"/)?.[1];
    const name = block.match(/name:\s*"([^"]+)"/)?.[1];
    if (id && name) pairs.push({ id, name });
  }
  return pairs;
}

export function getItalianCities() {
  const src = readSrc("src/content/flight-routes.ts");
  const section = src.match(
    /export const ITALIAN_CITIES[\s\S]*?=\s*\[([\s\S]*?)\];/
  );
  if (!section) throw new Error("Could not parse ITALIAN_CITIES");
  return parseIdNamePairs(section[1]);
}

export function getPolishDestinations() {
  const src = readSrc("src/content/flight-routes.ts");
  const section = src.match(
    /export const POLISH_DESTINATIONS[\s\S]*?=\s*\[([\s\S]*?)\];/
  );
  if (!section) throw new Error("Could not parse POLISH_DESTINATIONS");
  return parseIdNamePairs(section[1]);
}

export function getLaunchRoutes() {
  const origins = getItalianCities();
  const destinations = getPolishDestinations();
  return origins.flatMap((origin) =>
    destinations.map((destination) => ({
      origin: origin.id,
      destination: destination.id,
      originName: origin.name,
      destinationName: destination.name,
      path: `/voli/${origin.id}/${destination.id}`,
    }))
  );
}

export function getDestinationSlugs() {
  const src = readSrc("src/content/destinations.ts");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/** Paths mirrored from src/app/sitemap.ts */
export function getIndexablePaths() {
  const routes = getLaunchRoutes().map((r) => r.path);
  const destinations = getDestinationSlugs().map((s) => `/destinations/${s}`);
  const legal = ["/privacy", "/terms", "/cookies", "/gdpr"];

  return [
    "/",
    "/trip-designer",
    "/flights",
    "/strumenti/budget-viaggio-polonia",
    "/chi-siamo",
    "/confronta",
    "/confronta/polonia-vs-croazia",
    "/confronta/polonia-vs-praga",
    "/confronta/polonia-vs-budapest",
    "/confronta/polonia-vs-vienna",
    "/blog",
    "/blog/polonia-croazia-praga-budapest-2026",
    "/blog/weekend-krakow-2026",
    "/blog/voli-palermo-polonia-2026",
    "/blog/natale-polonia-2026",
    "/blog/weekend-varsavia-2026",
    "/blog/weekend-danzica-2026",
    "/blog/weekend-zakopane-2026",
    ...routes,
    ...destinations,
    ...legal,
  ];
}

export function parseSkyscannerMappings() {
  const src = readSrc("src/lib/affiliates/skyscanner.ts");
  const parseRecord = (name) => {
    const match = src.match(
      new RegExp(`const ${name}[^=]*=\\s*\\{([\\s\\S]*?)\\};`)
    );
    if (!match) throw new Error(`Could not parse ${name}`);
    const map = {};
    for (const m of match[1].matchAll(/(\w+):\s*"([^"]+)"/g)) {
      map[m[1]] = m[2];
    }
    return map;
  };
  return {
    origin: parseRecord("SKYSCANNER_ORIGIN"),
    destination: parseRecord("SKYSCANNER_DESTINATION"),
  };
}

/** Skyscanner slugs that must never be used for a given city id */
export const FORBIDDEN_ORIGIN_SLUGS = {
  palermo: ["palm"],
};

export const FORBIDDEN_ORIGIN_LABELS = {
  palermo: ["Palma de Mallorca", "Palma Mallorca"],
};

export const ROUTE_TRUST_REQUIRED_TEXT = [
  "Prezzo stimato",
  "Nessuna prenotazione diretta su VisitPolonia",
  "Link affiliato",
  "VisitPolonia non vende biglietti",
  "Stime editoriali",
];

export const ROUTE_TRUST_FORBIDDEN_PATTERNS = [
  /\bcheckout\b/i,
  /pagamento\s+su\s+VisitPolonia/i,
  /paga\s+su\s+VisitPolonia/i,
  /acquista\s+su\s+VisitPolonia/i,
  /compra\s+su\s+VisitPolonia/i,
  /prenota\s+su\s+VisitPolonia/i,
  /prezzo\s+garantito/i,
  /offerte\s+esclusive/i,
];

export const ROUTE_CTA_REQUIRED_TARGETS = [
  {
    label: "Skyscanner affiliate CTA",
    target: "https://www.skyscanner.it/transport/flights/",
  },
  {
    label: "Trip planner CTA",
    target: "/trip-designer?prompt=",
  },
  {
    label: "Destination guide CTA",
    target: "/destinations/",
  },
  {
    label: "Budget calculator CTA",
    target: "/strumenti/budget-viaggio-polonia",
  },
];

export const DESTINATION_TRUST_REQUIRED_TEXT = [
  "In sintesi",
  "Dati indicativi",
  "Prezzi stimati, non in tempo reale",
  "Pianifica il tuo viaggio",
];

export const DESTINATION_CTA_REQUIRED_TARGETS = [
  {
    label: "Trip planner CTA",
    target: "/trip-designer?prompt=",
  },
  {
    label: "Flight search CTA",
    target: "/flights",
  },
  {
    label: "Route guide CTA",
    target: "/voli/",
  },
];

export function getRouteTrustFailures(path, html) {
  if (!path.startsWith("/voli/")) return [];

  const failures = [];
  for (const text of ROUTE_TRUST_REQUIRED_TEXT) {
    if (!html.includes(text)) {
      failures.push(`Missing route trust text: "${text}"`);
    }
  }

  for (const pattern of ROUTE_TRUST_FORBIDDEN_PATTERNS) {
    if (pattern.test(html)) {
      failures.push(`Forbidden booking claim matched: ${pattern}`);
    }
  }

  for (const { label, target } of ROUTE_CTA_REQUIRED_TARGETS) {
    if (!html.includes(target)) {
      failures.push(`Missing route CTA target: ${label} (${target})`);
    }
  }

  return failures;
}

export function getDestinationTrustFailures(path, html) {
  if (!path.startsWith("/destinations/")) return [];

  const failures = [];
  for (const text of DESTINATION_TRUST_REQUIRED_TEXT) {
    if (!html.includes(text)) {
      failures.push(`Missing destination trust text: "${text}"`);
    }
  }

  for (const { label, target } of DESTINATION_CTA_REQUIRED_TARGETS) {
    if (!html.includes(target)) {
      failures.push(`Missing destination CTA target: ${label} (${target})`);
    }
  }

  for (const pattern of ROUTE_TRUST_FORBIDDEN_PATTERNS) {
    if (pattern.test(html)) {
      failures.push(`Forbidden booking claim matched: ${pattern}`);
    }
  }

  return failures;
}

function formatSkyscannerDate(date) {
  const year = date.getFullYear().toString().slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

export function buildSkyscannerPath(originId, destinationId, mappings) {
  const origin = mappings.origin[originId];
  const destination = mappings.destination[destinationId];
  if (!origin || !destination) {
    throw new Error(`Missing Skyscanner mapping for ${originId} → ${destinationId}`);
  }
  const outbound = new Date();
  outbound.setDate(outbound.getDate() + 30);
  const inbound = new Date(outbound);
  inbound.setDate(inbound.getDate() + 7);
  const out = formatSkyscannerDate(outbound);
  const inn = formatSkyscannerDate(inbound);
  return `/transport/flights/${origin}/${destination}/${out}/${inn}/`;
}

export function extractInternalLinks(html, fromPath) {
  const links = new Set();
  const pattern = /href=["'](\/[^"'#?]*)/g;
  for (const match of html.matchAll(pattern)) {
    const path = match[1].replace(/\/$/, "") || "/";
    links.add({ path: path === "" ? "/" : path, from: fromPath });
  }
  return [...links];
}

export function killServer(proc) {
  if (!proc || proc.killed) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { shell: true });
  } else {
    proc.kill("SIGTERM");
  }
}

async function waitForReady(baseUrl, maxMs = 90_000) {
  const deadline = Date.now() + maxMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(baseUrl, { redirect: "follow" });
      if (res.status < 500) return true;
    } catch {
      // still starting
    }
    await delay(500);
  }
  return false;
}

export async function withProductionServer(run) {
  let server;
  if (OWN_SERVER) {
    server = spawn("npm", ["run", "start"], {
      cwd: ROOT,
      env: { ...process.env, PORT },
      shell: true,
      stdio: ["ignore", "pipe", "pipe"],
    });
    server.stdout?.on("data", (chunk) => {
      if (chunk.toString().includes("Ready")) {
        process.stdout.write(`[trust] ${chunk}`);
      }
    });
    server.stderr?.on("data", (chunk) => {
      process.stderr.write(`[trust] ${chunk}`);
    });
    const ready = await waitForReady(BASE);
    if (!ready) {
      killServer(server);
      throw new Error("Production server did not become ready in time");
    }
  }

  try {
    return await run(BASE);
  } finally {
    if (OWN_SERVER && server) {
      killServer(server);
      await delay(1500);
    }
  }
}

export async function fetchStatus(base, path) {
  try {
    const res = await fetch(`${base}${path}`, { redirect: "follow" });
    return { path, status: res.status, ok: res.status === 200, body: res.ok ? await res.text() : "" };
  } catch (error) {
    return {
      path,
      status: "ERR",
      ok: false,
      body: "",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
