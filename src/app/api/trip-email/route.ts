import { NextResponse } from "next/server";
import { siteSettings } from "@/config/site";
import { getTripVoliPath } from "@/lib/trip-email";
import { newsletterService } from "@/server/services";
import { isBrevoConfigured } from "@/server/services/brevo-newsletter.service";
import { tripEmailSchema } from "@/lib/validation";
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

    const parsed = tripEmailSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(firstZodMessage(parsed.error), 400);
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

    return apiSuccess({
      subscribedAt: subscriber.subscribedAt,
      live: isBrevoConfigured(),
      guideUrl: `/destinations/${destination}`,
      voliUrl: voliPath,
    });
  } catch (error) {
    return handleRouteError(error, "Trip email API error", "Invio non riuscito");
  }
}
