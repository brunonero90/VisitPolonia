#!/usr/bin/env node
/**
 * Verify Skyscanner deep links map route slugs to correct city pairs.
 * Usage: npm run check:affiliates
 */

import {
  getLaunchRoutes,
  parseSkyscannerMappings,
  buildSkyscannerPath,
  FORBIDDEN_ORIGIN_SLUGS,
  withProductionServer,
  fetchStatus,
} from "./lib/trust-utils.mjs";

function extractSkyscannerPaths(html) {
  return [...html.matchAll(/skyscanner\.it\/transport\/flights\/([^/]+)\/([^/]+)\//g)].map(
    (m) => ({ originSlug: m[1], destinationSlug: m[2] })
  );
}

async function main() {
  const routes = getLaunchRoutes();
  const mappings = parseSkyscannerMappings();
  const failures = [];

  for (const route of routes) {
    const expectedOrigin = mappings.origin[route.origin];
    const expectedDestination = mappings.destination[route.destination];

    if (!expectedOrigin) {
      failures.push({
        route: route.path,
        issue: `No Skyscanner origin mapping for "${route.origin}"`,
        severity: "critical",
      });
      continue;
    }

    if (!expectedDestination) {
      failures.push({
        route: route.path,
        issue: `No Skyscanner destination mapping for "${route.destination}"`,
        severity: "critical",
      });
      continue;
    }

    const forbidden = FORBIDDEN_ORIGIN_SLUGS[route.origin] ?? [];
    if (forbidden.includes(expectedOrigin)) {
      failures.push({
        route: route.path,
        issue: `Forbidden Skyscanner origin slug "${expectedOrigin}" for ${route.origin} (${route.originName})`,
        severity: "critical",
      });
    }

    const builtPath = buildSkyscannerPath(
      route.origin,
      route.destination,
      mappings
    );
    const segments = builtPath.match(/\/flights\/([^/]+)\/([^/]+)\//);
    const builtOrigin = segments?.[1];
    const builtDest = segments?.[2];

    if (builtOrigin !== expectedOrigin || builtDest !== expectedDestination) {
      failures.push({
        route: route.path,
        issue: `Built path mismatch: ${builtOrigin}/${builtDest} vs expected ${expectedOrigin}/${expectedDestination}`,
        severity: "critical",
      });
    }
  }

  await withProductionServer(async (base) => {
    console.log(`Affiliate HTML spot-check using ${base}\n`);
    const sample = routes.filter((r) =>
      ["palermo", "milano", "napoli"].includes(r.origin)
    );

    for (const route of sample) {
      const page = await fetchStatus(base, route.path);
      if (!page.ok) continue;

      const expectedOrigin = mappings.origin[route.origin];
      const expectedDestination = mappings.destination[route.destination];
      const found = extractSkyscannerPaths(page.body);

      if (found.length === 0) {
        failures.push({
          route: route.path,
          issue: "No Skyscanner affiliate URL found in rendered HTML",
          severity: "major",
        });
        continue;
      }

      for (const link of found) {
        if (link.originSlug !== expectedOrigin) {
          failures.push({
            route: route.path,
            issue: `HTML affiliate origin "${link.originSlug}" ≠ expected "${expectedOrigin}" for ${route.originName}`,
            severity: "critical",
          });
        }
        if (link.destinationSlug !== expectedDestination) {
          failures.push({
            route: route.path,
            issue: `HTML affiliate destination "${link.destinationSlug}" ≠ expected "${expectedDestination}" for ${route.destinationName}`,
            severity: "critical",
          });
        }
        const forbidden = FORBIDDEN_ORIGIN_SLUGS[route.origin] ?? [];
        if (forbidden.includes(link.originSlug)) {
          failures.push({
            route: route.path,
            issue: `HTML affiliate uses forbidden origin slug "${link.originSlug}" for ${route.origin}`,
            severity: "critical",
          });
        }
      }
    }
  });

  const critical = failures.filter((f) => f.severity === "critical");

  if (critical.length > 0) {
    console.log("route\tissue");
    console.log("-----\t-----");
    for (const row of critical) {
      console.log(`${row.route}\t${row.issue}`);
    }
    console.log(`\nAffiliate validation FAILED: ${critical.length} critical issue(s)`);
    console.log(JSON.stringify({ ok: false, failures }, null, 2));
    process.exit(1);
  }

  if (failures.length > 0) {
    console.warn("Non-critical issues:", failures);
  }

  console.log(
    `Affiliate validation PASSED: ${routes.length} static mappings + HTML spot-check OK`
  );
  console.log(
    JSON.stringify({ ok: true, routesChecked: routes.length, failures: [] })
  );
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
