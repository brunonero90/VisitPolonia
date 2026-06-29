import type { NewsletterSubscriber } from "@/types";
import { newsletterSchema } from "@/lib/validation";
import { logger } from "@/lib/logger";

export interface INewsletterService {
  subscribe(
    email: string,
    source?: string,
    attributes?: Record<string, string | number>
  ): Promise<NewsletterSubscriber>;
}

export class MockNewsletterService implements INewsletterService {
  private readonly subscribers: NewsletterSubscriber[] = [];

  async subscribe(
    email: string,
    source = "homepage",
    attributes?: Record<string, string | number>
  ): Promise<NewsletterSubscriber> {
    const parsed = newsletterSchema.safeParse({ email, source });
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Email non valida");
    }

    const subscriber: NewsletterSubscriber = {
      email: parsed.data.email,
      subscribedAt: new Date().toISOString(),
      source: parsed.data.source ?? source,
    };

    this.subscribers.push(subscriber);
    logger.info("Newsletter subscription", {
      email: subscriber.email,
      source,
      attributes,
    });

    return subscriber;
  }
}
