import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  logError: vi.fn(),
  subscribe: vi.fn(),
}));

vi.mock("@/lib/logger", () => ({
  logger: {
    debug: vi.fn(),
    error: mocks.logError,
    info: vi.fn(),
    warn: vi.fn(),
  },
}));

vi.mock("@/server/services", () => ({
  newsletterService: {
    subscribe: mocks.subscribe,
  },
}));

vi.mock("@/server/services/brevo-newsletter.service", () => ({
  isBrevoConfigured: () => false,
}));

import { POST } from "@/app/api/budget-email/route";

const validPayload = {
  email: "budget@example.com",
  origin: "milano",
  destination: "krakow",
  days: 4,
  style: "medio",
  totalMin: 500,
  totalMax: 900,
};

function jsonRequest(body: unknown) {
  return new Request("http://test.local/api/budget-email", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function malformedRequest() {
  return new Request("http://test.local/api/budget-email", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{bad json",
  });
}

async function readJson(response: Response) {
  return {
    status: response.status,
    body: (await response.json()) as Record<string, unknown>,
  };
}

describe("POST /api/budget-email", () => {
  beforeEach(() => {
    mocks.logError.mockReset();
    mocks.subscribe.mockReset();
    mocks.subscribe.mockResolvedValue({
      email: "budget@example.com",
      source: "budget-calculator",
      subscribedAt: "2026-07-02T10:00:00.000Z",
    });
  });

  it("subscribes valid calculator payload", async () => {
    const result = await readJson(await POST(jsonRequest(validPayload)));

    expect(result).toEqual({
      status: 200,
      body: {
        ok: true,
        subscribedAt: "2026-07-02T10:00:00.000Z",
        live: false,
        voliUrl: "/voli/milano/krakow",
      },
    });
    expect(mocks.subscribe).toHaveBeenCalledWith(
      "budget@example.com",
      "budget-calculator",
      expect.objectContaining({
        BUDGET_ORIGIN: "milano",
        BUDGET_DESTINATION: "krakow",
        BUDGET_DAYS: 4,
        BUDGET_STYLE: "medio",
        BUDGET_MIN: 500,
        BUDGET_MAX: 900,
        BUDGET_VOLI_URL: "https://visitpolonia.it/voli/milano/krakow",
      })
    );
  });

  it("rejects boundary validation failures", async () => {
    const result = await readJson(
      await POST(jsonRequest({ ...validPayload, email: "bad", days: 1 }))
    );

    expect(result.status).toBe(400);
    expect(result.body.ok).toBe(false);
    expect(result.body.error).toBe("Inserisci un indirizzo email valido");
    expect(mocks.subscribe).not.toHaveBeenCalled();
  });

  it("returns 400 for malformed JSON", async () => {
    const result = await readJson(await POST(malformedRequest()));

    expect(result.status).toBe(400);
    expect(result.body.ok).toBe(false);
    expect(String(result.body.error)).toContain("JSON valido");
    expect(mocks.subscribe).not.toHaveBeenCalled();
  });

  it("returns a stable failure shape when the newsletter service fails", async () => {
    const providerError = new Error("provider down");
    mocks.subscribe.mockRejectedValueOnce(providerError);

    const result = await readJson(await POST(jsonRequest(validPayload)));

    expect(result).toEqual({
      status: 500,
      body: { ok: false, error: "Invio non riuscito" },
    });
    expect(mocks.logError).toHaveBeenCalledWith("Budget email API error", providerError);
  });
});
