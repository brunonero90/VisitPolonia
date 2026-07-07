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

import { POST } from "@/app/api/newsletter/route";

function jsonRequest(body: unknown) {
  return new Request("http://test.local/api/newsletter", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function malformedRequest() {
  return new Request("http://test.local/api/newsletter", {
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

describe("POST /api/newsletter", () => {
  beforeEach(() => {
    mocks.logError.mockReset();
    mocks.subscribe.mockReset();
    mocks.subscribe.mockResolvedValue({
      email: "ciao@example.com",
      source: "homepage",
      subscribedAt: "2026-07-02T10:00:00.000Z",
    });
  });

  it("subscribes a valid email", async () => {
    const result = await readJson(await POST(jsonRequest({ email: "ciao@example.com" })));

    expect(result).toEqual({
      status: 200,
      body: { ok: true, subscribedAt: "2026-07-02T10:00:00.000Z" },
    });
    expect(mocks.subscribe).toHaveBeenCalledWith("ciao@example.com", "homepage");
  });

  it("rejects invalid email before service call", async () => {
    const result = await readJson(await POST(jsonRequest({ email: "nope" })));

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

    const result = await readJson(await POST(jsonRequest({ email: "ciao@example.com" })));

    expect(result).toEqual({
      status: 500,
      body: { ok: false, error: "Iscrizione non riuscita" },
    });
    expect(mocks.logError).toHaveBeenCalledWith("Newsletter API error", providerError);
  });
});
