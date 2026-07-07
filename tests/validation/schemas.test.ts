import { describe, it, expect } from "vitest";
import {
  budgetEmailSchema,
  destinationParamsSchema,
  newsletterSchema,
  tripEmailSchema,
} from "@/lib/validation";

describe("newsletterSchema", () => {
  it("accepts valid email", () => {
    const result = newsletterSchema.safeParse({ email: "test@example.com" });
    expect(result.success).toBe(true);
  });

  it("trims email and keeps submit source", () => {
    const result = newsletterSchema.parse({
      email: " test@example.com ",
      source: "homepage",
    });

    expect(result).toEqual({
      email: "test@example.com",
      source: "homepage",
    });
  });

  it("rejects invalid email", () => {
    const result = newsletterSchema.safeParse({ email: "not-an-email" });
    expect(result.success).toBe(false);
  });
});

describe("destinationParamsSchema", () => {
  it("accepts valid slug", () => {
    const result = destinationParamsSchema.safeParse({ slug: "krakow" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid slug characters", () => {
    const result = destinationParamsSchema.safeParse({ slug: "Kraków!" });
    expect(result.success).toBe(false);
  });
});

describe("budgetEmailSchema", () => {
  const validBudget = {
    email: "budget@example.com",
    origin: "milano",
    destination: "krakow",
    days: 2,
    style: "economico",
    totalMin: 100,
    totalMax: 200,
  };

  it("accepts lower and upper day bounds", () => {
    expect(budgetEmailSchema.safeParse(validBudget).success).toBe(true);
    expect(budgetEmailSchema.safeParse({ ...validBudget, days: 14 }).success).toBe(true);
  });

  it("rejects days outside bounds and non-positive totals", () => {
    expect(budgetEmailSchema.safeParse({ ...validBudget, days: 1 }).success).toBe(false);
    expect(budgetEmailSchema.safeParse({ ...validBudget, days: 15 }).success).toBe(false);
    expect(budgetEmailSchema.safeParse({ ...validBudget, totalMin: 0 }).success).toBe(false);
  });
});

describe("tripEmailSchema", () => {
  const validTrip = {
    email: "trip@example.com",
    destination: "krakow",
    days: 2,
    summary: "Food and history",
    title: "Krakow weekend",
  };

  it("accepts lower and upper day bounds", () => {
    expect(tripEmailSchema.safeParse(validTrip).success).toBe(true);
    expect(tripEmailSchema.safeParse({ ...validTrip, days: 21 }).success).toBe(true);
  });

  it("rejects invalid slugs and overlong copy", () => {
    expect(tripEmailSchema.safeParse({ ...validTrip, destination: "Krakow!" }).success).toBe(false);
    expect(tripEmailSchema.safeParse({ ...validTrip, summary: "x".repeat(501) }).success).toBe(false);
    expect(tripEmailSchema.safeParse({ ...validTrip, title: "x".repeat(201) }).success).toBe(false);
  });
});
