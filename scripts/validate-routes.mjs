#!/usr/bin/env node
/**
 * Verify every launch route resolves to HTTP 200 with correct city names.
 * Usage: npm run build && npm run check:routes
 */

import {
  getLaunchRoutes,
  FORBIDDEN_ORIGIN_LABELS,
  withProductionServer,
  fetchStatus,
} from "./lib/trust-utils.mjs";

async function main() {
  const routes = getLaunchRoutes();
  const failures = [];

  await withProductionServer(async (base) => {
    console.log(`Route validator using ${base}\n`);
    console.log(`Checking ${routes.length} launch routes...\n`);

    for (const route of routes) {
      const result = await fetchStatus(base, route.path);
      if (!result.ok) {
        failures.push({
          path: route.path,
          issue: `HTTP ${result.status}`,
          severity: "critical",
        });
        continue;
      }

      if (!result.body.includes(route.originName)) {
        failures.push({
          path: route.path,
          issue: `Missing origin name "${route.originName}" in page HTML`,
          severity: "critical",
        });
      }

      if (!result.body.includes(route.destinationName)) {
        failures.push({
          path: route.path,
          issue: `Missing destination name "${route.destinationName}" in page HTML`,
          severity: "critical",
        });
      }

      const forbiddenLabels = FORBIDDEN_ORIGIN_LABELS[route.origin] ?? [];
      for (const label of forbiddenLabels) {
        if (result.body.includes(label)) {
          failures.push({
            path: route.path,
            issue: `Ambiguous mapping: page contains forbidden label "${label}" for origin ${route.origin}`,
            severity: "critical",
          });
        }
      }
    }
  });

  if (failures.length > 0) {
    console.log("path\tissue");
    console.log("----\t-----");
    for (const row of failures) {
      console.log(`${row.path}\t${row.issue}`);
    }
    console.log(`\nRoute validation FAILED: ${failures.length}/${routes.length}`);
    console.log(JSON.stringify({ ok: false, failures }, null, 2));
    process.exit(1);
  }

  console.log(`Route validation PASSED: ${routes.length}/${routes.length} routes OK`);
  console.log(JSON.stringify({ ok: true, routesChecked: routes.length, failures: [] }));
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
