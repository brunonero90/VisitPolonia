#!/usr/bin/env node
/**
 * ADR-020 runtime smoke — HTTP 200 checks on money URLs after `next start`.
 * Usage: npm run build && npm run smoke
 * Env: SMOKE_PORT (default 3010), SMOKE_BASE_URL (skip spawn if set)
 */

import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const PORT = process.env.SMOKE_PORT ?? "3010";
const BASE = process.env.SMOKE_BASE_URL ?? `http://127.0.0.1:${PORT}`;
const OWN_SERVER = !process.env.SMOKE_BASE_URL;

const CHECKS = [
  { path: "/flights", why: "Hub — SPRINT-0005 regression" },
  { path: "/flights?from=milano", why: "Search funnel" },
  { path: "/voli/milano/krakow", why: "Money page sample" },
  { path: "/strumenti/budget-viaggio-polonia", why: "Calculator + email gate" },
  { path: "/trip-designer", why: "Planner + email gate" },
  { path: "/confronta", why: "Comparison hub" },
  { path: "/confronta/polonia-vs-croazia", why: "Comparison cluster" },
  { path: "/confronta/polonia-vs-praga", why: "Comparison cluster" },
  { path: "/confronta/polonia-vs-budapest", why: "Comparison cluster" },
  { path: "/confronta/polonia-vs-vienna", why: "Comparison cluster" },
  { path: "/chi-siamo", why: "Trust page" },
  { path: "/blog", why: "Blog index" },
  {
    path: "/blog/polonia-croazia-praga-budapest-2026",
    why: "Blog pillar",
  },
  { path: "/blog/weekend-krakow-2026", why: "Blog post #2" },
  { path: "/blog/voli-palermo-polonia-2026", why: "Blog post #3" },
  { path: "/blog/natale-polonia-2026", why: "Blog post #4" },
  { path: "/blog/weekend-varsavia-2026", why: "Blog post #5" },
  { path: "/blog/weekend-danzica-2026", why: "Blog post #6" },
  { path: "/blog/weekend-zakopane-2026", why: "Blog post #7" },
];

function killServer(proc) {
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
      // server still starting
    }
    await delay(500);
  }
  return false;
}

async function checkUrl(path) {
  const url = `${BASE}${path}`;
  try {
    const res = await fetch(url, { redirect: "follow" });
    return { path, status: res.status, ok: res.status === 200 };
  } catch (error) {
    return {
      path,
      status: "ERR",
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

async function main() {
  let server;

  if (OWN_SERVER) {
    console.log(`Starting next start on port ${PORT}...`);
    server = spawn("npm", ["run", "start"], {
      env: { ...process.env, PORT },
      shell: true,
      stdio: ["ignore", "pipe", "pipe"],
    });

    server.stdout?.on("data", (chunk) => {
      const line = chunk.toString();
      if (line.includes("Ready")) process.stdout.write(`[smoke] ${line}`);
    });
    server.stderr?.on("data", (chunk) => {
      process.stderr.write(`[smoke] ${chunk}`);
    });

    const ready = await waitForReady(BASE);
    if (!ready) {
      console.error("\nSmoke failed: server did not become ready in time.");
      killServer(server);
      process.exit(1);
    }
    console.log(`Server ready at ${BASE}\n`);
  } else {
    console.log(`Using existing server: ${BASE}\n`);
  }

  const results = await Promise.all(
    CHECKS.map(async ({ path, why }) => {
      const result = await checkUrl(path);
      return { ...result, why };
    })
  );

  console.log("URL\tStatus\tWhy");
  console.log("---\t------\t---");
  for (const row of results) {
    const flag = row.ok ? "OK" : "FAIL";
    console.log(`${row.path}\t${row.status}\t${row.why} [${flag}]`);
    if (row.error) console.log(`  error: ${row.error}`);
  }

  const failed = results.filter((r) => !r.ok);

  if (OWN_SERVER) {
    console.log("\nStopping smoke server...");
    killServer(server);
    await delay(1500);
  }

  if (failed.length > 0) {
    console.error(`\nSmoke FAILED: ${failed.length}/${results.length} URLs`);
    process.exit(1);
  }

  console.log(`\nSmoke PASSED: ${results.length}/${results.length} URLs returned 200`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
