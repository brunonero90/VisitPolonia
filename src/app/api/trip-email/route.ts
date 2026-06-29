import { NextResponse } from "next/server";
import { siteSettings } from "@/config/site";
import { getTripVoliPath } from "@/lib/trip-email";
import { newsletterService } from "@/server/services";
import { isBrevoConfigured } from "@/server/services/brevo-newsletter.service";
import { tripEmailSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = tripEmailSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dati non validi" },
        { status: 400 }
      );
    }

    const { email, destination, days, summary, title, origin } = parsed.data;
    const guideUrl = `${siteSettings.url}/destinations/${destination}`;
    const voliPath = getTripVoliPath(destination, origin);
    const voliUrl = voliPath ? `${siteSettings.url}${voliPath}` : "";

    const subscriber = await newsletterService.subscribe(
      email,
      "trip-designer",
      {
        TRIP_DESTINATION: destination,
        TRIP_DAYS: days,
        TRIP_SUMMARY: summary.slice(0, 250),
        TRIP_TITLE: title.slice(0, 120),
        TRIP_GUIDE_URL: guideUrl,
        ...(origin ? { TRIP_ORIGIN: origin } : {}),
        ...(voliUrl ? { TRIP_VOLI_URL: voliUrl } : {}),
      }
    );

    return NextResponse.json({
      ok: true,
      subscribedAt: subscriber.subscribedAt,
      live: isBrevoConfigured(),
      guideUrl: `/destinations/${destination}`,
      voliUrl: voliPath,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invio non riuscito";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
