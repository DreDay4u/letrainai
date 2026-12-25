import { defineAction, ActionError } from "astro:actions";
import { z } from "astro/zod";

import {
  CONTACT_FAILED_MESSAGE,
  CONTACT_RATE_LIMIT_MESSAGE,
  CONTACT_SUCCESS_MESSAGE,
  isRateLimited,
  persistContactLead,
  validateContactPayload,
} from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { getClientIp } from "@/lib/client-ip";

/**
 * Astro Actions — Phase 5.
 *
 * `contact` is a thin wrapper around src/lib/contact.ts (framework-free
 * logic, unit-testable). Legacy route semantics preserved: rate limit ->
 * validate -> persist (failure is reported) -> best-effort analytics.
 * The user never sees a stack trace.
 *
 * Turnstile: DEFERRED (locked decision — limiter labeled TRANSITIONAL).
 */

export const server = {
  contact: defineAction({
    accept: "json",
    input: z.record(z.string(), z.unknown()),
    handler: async (rawInput, context) => {
      // Rate limit: 5 submissions per IP per hour (TRANSITIONAL in-memory).
      if (isRateLimited(getClientIp(context.request))) {
        throw new ActionError({
          code: "TOO_MANY_REQUESTS",
          message: CONTACT_RATE_LIMIT_MESSAGE,
        });
      }

      const validation = validateContactPayload(rawInput);
      if (!validation.ok) {
        throw new ActionError({
          code: "BAD_REQUEST",
          message: validation.message,
        });
      }

      // A lead we did not store is a lead we lost, and nothing else records
      // it. Say so, so the visitor can email instead of waiting on us.
      const { insertedId } = await persistContactLead(validation.lead);
      if (!insertedId) {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: CONTACT_FAILED_MESSAGE,
        });
      }

      // Best-effort analytics (fire-and-forget).
      void trackEvent("contact_submit", null, null, null);

      return {
        success: true,
        message: CONTACT_SUCCESS_MESSAGE,
      };
    },
  }),
};
