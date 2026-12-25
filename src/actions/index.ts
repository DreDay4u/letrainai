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
import { sendLeadAlert } from "@/lib/lead-alert";
import { getClientIp } from "@/lib/client-ip";

/**
 * Astro Actions — Phase 5.
 *
 * `contact` is a thin wrapper around src/lib/contact.ts (framework-free
 * logic, unit-testable). Legacy route semantics preserved: rate limit ->
 * validate -> persist + email alert (failure of both is reported) -> best-effort analytics.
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

      // Store it and email it. Only if both fail is the lead lost, and then
      // the visitor is told, so they can email instead of waiting on us.
      const [{ insertedId }, alerted] = await Promise.all([
        persistContactLead(validation.lead),
        sendLeadAlert(validation.lead),
      ]);
      if (!insertedId && !alerted) {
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
