import { NextResponse } from "next/server";
import { siteSettings } from "@/config/site";
import { getRoutePagePath } from "@/content/launch-routes";
import { newsletterService } from "@/server/services";
import { isBrevoConfigured } from "@/server/services/brevo-newsletter.service";
import { budgetEmailSchema } from "@/lib/validation";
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

    const parsed = budgetEmailSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(firstZodMessage(parsed.error), 400);
    }

    const {
      email,
      origin,
      destination,
      days,
      style,
      totalMin,
      totalMax,
    } = parsed.data;

    const routePath = getRoutePagePath(origin, destination);
    const voliUrl = `${siteSettings.url}${routePath}`;

    const subscriber = await newsletterService.subscribe(
      email,
      "budget-calculator",
      {
        BUDGET_ORIGIN: origin,
        BUDGET_DESTINATION: destination,
        BUDGET_DAYS: days,
        BUDGET_STYLE: style,
        BUDGET_MIN: totalMin,
        BUDGET_MAX: totalMax,
        BUDGET_VOLI_URL: voliUrl,
      }
    );

    return apiSuccess({
      subscribedAt: subscriber.subscribedAt,
      live: isBrevoConfigured(),
      voliUrl: routePath,
    });
  } catch (error) {
    return handleRouteError(error, "Budget email API error", "Invio non riuscito");
  }
}
