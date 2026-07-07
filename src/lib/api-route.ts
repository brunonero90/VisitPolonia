import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { logger } from "@/lib/logger";

type ApiErrorStatus = 400 | 429 | 500;

export function apiSuccess<T extends Record<string, unknown>>(data?: T) {
  return NextResponse.json({ ok: true, ...data });
}

export function apiError(error: string, status: ApiErrorStatus = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export function firstZodMessage(error: ZodError): string {
  return error.issues[0]?.message ?? "Dati non validi";
}

export async function parseJsonBody(
  request: Request
): Promise<unknown | NextResponse> {
  try {
    return await request.json();
  } catch {
    return apiError(
      "Il corpo della richiesta non è JSON valido.",
      400
    );
  }
}

export function handleRouteError(
  error: unknown,
  logContext: string,
  fallback = "Si è verificato un errore imprevisto. Riprova tra poco."
) {
  if (error instanceof SyntaxError) {
    return apiError("Il corpo della richiesta non è JSON valido.", 400);
  }

  logger.error(logContext, error);
  return apiError(fallback, 500);
}
