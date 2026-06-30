import { NextResponse } from "next/server";
import { newsletterService } from "@/server/services";
import { newsletterSchema } from "@/lib/validation";
import {
  apiSuccess,
  apiError,
  firstZodMessage,
  handleRouteError,
  parseJsonBody,
} from "@/lib/api-route";

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request);
    if (body instanceof NextResponse) return body;

    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(firstZodMessage(parsed.error), 400);
    }

    const subscriber = await newsletterService.subscribe(
      parsed.data.email,
      parsed.data.source ?? "homepage"
    );

    return apiSuccess({ subscribedAt: subscriber.subscribedAt });
  } catch (error) {
    return handleRouteError(error, "Newsletter API error", "Iscrizione non riuscita");
  }
}
