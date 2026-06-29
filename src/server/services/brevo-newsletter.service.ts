import type { INewsletterService } from "./newsletter.service";
import { MockNewsletterService } from "./newsletter.service";
import { newsletterSchema } from "@/lib/validation";
import { logger } from "@/lib/logger";
import type { NewsletterSubscriber } from "@/types";

export class BrevoNewsletterService implements INewsletterService {
  private readonly apiKey: string;
  private readonly listId: number;

  constructor(apiKey = process.env.BREVO_API_KEY ?? "", listId?: string) {
    this.apiKey = apiKey;
    this.listId = parseInt(listId ?? process.env.BREVO_LIST_ID ?? "0", 10);
  }

  async subscribe(
    email: string,
    source = "homepage",
    attributes?: Record<string, string | number>
  ): Promise<NewsletterSubscriber> {
    const parsed = newsletterSchema.safeParse({ email, source });
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Email non valida");
    }

    if (!this.apiKey || !this.listId) {
      throw new Error("Newsletter non configurata");
    }

    const brevoAttributes: Record<string, string | number> = {
      SOURCE: parsed.data.source ?? source,
      ...attributes,
    };

    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "api-key": this.apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: parsed.data.email,
        listIds: [this.listId],
        attributes: brevoAttributes,
        updateEnabled: true,
      }),
    });

    if (!response.ok && response.status !== 400) {
      const body = await response.text();
      logger.error("Brevo subscribe failed", { status: response.status, body });
      throw new Error("Iscrizione non riuscita. Riprova tra poco.");
    }

    const subscriber: NewsletterSubscriber = {
      email: parsed.data.email,
      subscribedAt: new Date().toISOString(),
      source: parsed.data.source ?? source,
    };

    logger.info("Newsletter subscription via Brevo", {
      email: subscriber.email,
      source: subscriber.source,
    });

    return subscriber;
  }
}

export function isBrevoConfigured(): boolean {
  return Boolean(process.env.BREVO_API_KEY && process.env.BREVO_LIST_ID);
}

function createNewsletterService(): INewsletterService {
  if (isBrevoConfigured()) {
    return new BrevoNewsletterService();
  }
  return new MockNewsletterService();
}

export const newsletterService = createNewsletterService();
