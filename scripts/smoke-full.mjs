#!/usr/bin/env node
/**
 * SPRINT-0046 full runtime smoke: every indexable URL must return HTTP 200.
 * Usage: npm run build && npm run smoke:full
 * Env: SMOKE_PORT/TRUST_PORT (default 3010), SMOKE_BASE_URL/TRUST_BASE_URL.
 */

import {
  fetchStatus,
  getDestinationTrustFailures,
  getIndexablePaths,
  getRouteTrustFailures,
  withProductionServer,
} from "./lib/trust-utils.mjs";

async function main() {
  const paths = [...new Set([...getIndexablePaths(), "/robots.txt", "/sitemap.xml"])];
  const failures = [];

  await withProductionServer(async (base) => {
    console.log(`Full smoke using ${base}`);
    console.log(`Checking ${paths.length} indexable URLs...\n`);

    const results = await Promise.all(paths.map((path) => fetchStatus(base, path)));

    console.log("URL\tStatus");
    console.log("---\t------");
    for (const result of results) {
      const flag = result.ok ? "OK" : "FAIL";
      console.log(`${result.path}\t${result.status} [${flag}]`);
      if (result.error) console.log(`  error: ${result.error}`);
      if (!result.ok) failures.push(result);
      if (result.ok) {
        const trustFailures = [
          ...getRouteTrustFailures(result.path, result.body),
          ...getDestinationTrustFailures(result.path, result.body),
        ];
        for (const issue of trustFailures) {
          failures.push({ ...result, ok: false, issue });
          console.log(`  trust: ${issue}`);
        }
      }
    }
  });

  if (failures.length > 0) {
    console.error(`\nFull smoke FAILED: ${failures.length}/${paths.length} URLs`);
    console.error(JSON.stringify({ ok: false, checked: paths.length, failures }, null, 2));
    process.exit(1);
  }

  console.log(
    `\nFull smoke PASSED: ${paths.length}/${paths.length} URLs returned 200 and route/destination trust assertions passed`
  );
  console.log(JSON.stringify({ ok: true, checked: paths.length, failures: [] }));
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
