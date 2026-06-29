import { describe, it, expect } from "vitest";
import { MockSearchService } from "@/server/services/search.service";

describe("MockSearchService", () => {
  const search = new MockSearchService();

  it("finds cities matching query", async () => {
    const results = await search.searchCities("Krak");
    expect(results.some((r) => r.title.includes("Krak"))).toBe(true);
  });

  it("returns combined global search results", async () => {
    const results = await search.search("Krak");
    expect(results.length).toBeGreaterThan(0);
  });
});
