import { NextResponse } from "next/server";
import { newsletterService } from "@/server/services";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dati non validi" },
        { status: 400 }
      );
    }

    const subscriber = await newsletterService.subscribe(
      parsed.data.email,
      parsed.data.source ?? "homepage"
    );

    return NextResponse.json({
      ok: true,
      subscribedAt: subscriber.subscribedAt,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Iscrizione non riuscita";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
