import { describe, it, expect } from "vitest";
import { newsletterSchema, destinationParamsSchema } from "@/lib/validation";

describe("newsletterSchema", () => {
  it("accepts valid email", () => {
    const result = newsletterSchema.safeParse({ email: "test@example.com" });
    expect(result.success).toBe(true);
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
