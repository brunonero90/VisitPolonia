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

import { POST } from "@/app/api/trip-email/route";

const validPayload = {
  email: "trip@example.com",
  destination: "zakopane",
  days: 5,
  summary: "Montagne, terme e cucina locale.",
  title: "Weekend lungo a Zakopane",
  origin: "roma",
};

function jsonRequest(body: unknown) {
  return new Request("http://test.local/api/trip-email", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function malformedRequest() {
  return new Request("http://test.local/api/trip-email", {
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

describe("POST /api/trip-email", () => {
  beforeEach(() => {
    mocks.logError.mockReset();
    mocks.subscribe.mockReset();
    mocks.subscribe.mockResolvedValue({
      email: "trip@example.com",
      source: "trip-designer",
      subscribedAt: "2026-07-02T10:00:00.000Z",
    });
  });

  it("subscribes valid trip payload", async () => {
    const result = await readJson(await POST(jsonRequest(validPayload)));

    expect(result).toEqual({
      status: 200,
      body: {
        ok: true,
        subscribedAt: "2026-07-02T10:00:00.000Z",
        live: false,
        guideUrl: "/destinations/zakopane",
        voliUrl: "/voli/roma/krakow",
      },
    });
    expect(mocks.subscribe).toHaveBeenCalledWith(
      "trip@example.com",
      "trip-designer",
      expect.objectContaining({
        TRIP_DESTINATION: "zakopane",
        TRIP_DAYS: 5,
        TRIP_ORIGIN: "roma",
        TRIP_GUIDE_URL: "https://visitpolonia.it/destinations/zakopane",
        TRIP_VOLI_URL: "https://visitpolonia.it/voli/roma/krakow",
      })
    );
  });

  it("rejects invalid destination slug", async () => {
    const result = await readJson(
      await POST(jsonRequest({ ...validPayload, destination: "Zako!" }))
    );

    expect(result.status).toBe(400);
    expect(result.body.ok).toBe(false);
    expect(result.body.error).toBe("Destinazione non valida");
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
    expect(mocks.logError).toHaveBeenCalledWith("Trip email API error", providerError);
  });
});
