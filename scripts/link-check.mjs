#!/usr/bin/env node
/**
 * Crawl indexable pages and verify internal links return HTTP 200.
 * Usage: npm run build && npm run check:links
 */

import {
  getIndexablePaths,
  extractInternalLinks,
  withProductionServer,
  fetchStatus,
} from "./lib/trust-utils.mjs";

async function main() {
  const indexable = new Set(getIndexablePaths());
  const broken = [];
  const checked = new Map();
  const sources = [];

  await withProductionServer(async (base) => {
    console.log(`Link check using ${base}\n`);
    const pages = getIndexablePaths();

    for (const pagePath of pages) {
      const page = await fetchStatus(base, pagePath);
      if (!page.ok) {
        broken.push({
          href: pagePath,
          status: page.status,
          foundOn: "(indexable page)",
          severity: "critical",
        });
        continue;
      }

      const links = extractInternalLinks(page.body, pagePath);
      for (const { path, from } of links) {
        if (!path.startsWith("/")) continue;
        const key = path;
        if (!checked.has(key)) {
          const result = await fetchStatus(base, path);
          checked.set(key, result);
        }
        const result = checked.get(key);
        if (!result.ok) {
          broken.push({
            href: path,
            status: result.status,
            foundOn: from,
            severity: indexable.has(path) ? "critical" : "major",
          });
        }
      }
    }

    sources.push({
      pagesCrawled: pages.length,
      uniqueLinksChecked: checked.size,
      brokenCount: broken.length,
      broken,
    });
  });

  const report = sources[0];
  console.log("Pages crawled:", report.pagesCrawled);
  console.log("Unique internal links checked:", report.uniqueLinksChecked);
  console.log("Broken links:", report.brokenCount);
  console.log("");

  if (report.brokenCount > 0) {
    console.log("href\tstatus\tfoundOn");
    console.log("---\t------\t--------");
    for (const row of report.broken) {
      console.log(`${row.href}\t${row.status}\t${row.foundOn}`);
    }
    console.log("\nJSON:", JSON.stringify(report, null, 2));
    process.exit(1);
  }

  console.log("Link check PASSED — all internal links returned 200");
  console.log(JSON.stringify({ ok: true, ...report, broken: [] }));
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
