import { NextResponse } from "next/server";
import { siteSettings } from "@/config/site";
import { getRoutePagePath } from "@/content/launch-routes";
import { newsletterService } from "@/server/services";
import { isBrevoConfigured } from "@/server/services/brevo-newsletter.service";
import { budgetEmailSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = budgetEmailSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dati non validi" },
        { status: 400 }
      );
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

    return NextResponse.json({
      ok: true,
      subscribedAt: subscriber.subscribedAt,
      live: isBrevoConfigured(),
      voliUrl: routePath,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invio non riuscito";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
