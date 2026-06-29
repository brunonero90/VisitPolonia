import { describe, it, expect } from "vitest";
import { MockDestinationRepository } from "@/server/repositories/destination.repository";

describe("MockDestinationRepository", () => {
  const repo = new MockDestinationRepository();

  it("finds krakow by slug", async () => {
    const dest = await repo.findBySlug("krakow");
    expect(dest?.name).toBe("Kraków");
  });

  it("returns all destinations", async () => {
    const all = await repo.findAll();
    expect(all.length).toBeGreaterThan(0);
  });
});
