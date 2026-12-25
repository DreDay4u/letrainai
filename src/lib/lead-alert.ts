import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

import type { ContactLead } from "./contact";

const TIMEOUT_MS = 6_000;

/**
 * Email each new lead through AWS SES. Never throws: false means no email
 * went out (not configured, or SES refused). Credentials come from the
 * standard AWS environment variables.
 */
export async function sendLeadAlert(lead: ContactLead): Promise<boolean> {
  const from = process.env.LEAD_ALERT_FROM;
  const to = (process.env.LEAD_ALERT_TO || "andre@letrainai.com")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
  const region = process.env.AWS_REGION;
  if (!from || !region) {
    console.warn("[lead-alert] not configured, no email sent");
    return false;
  }

  // One line only: the name is visitor input and goes into a header.
  const subject = `New request: ${lead.service_interest || "Contact form"} from ${lead.name}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 150);
  const body = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Asked about", lead.service_interest],
    ["Industry", lead.industry],
    ["Company size", lead.company_size],
    ["Preferred time", lead.preferred_time],
    ["Message", lead.message],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  try {
    await new SESv2Client({ region, maxAttempts: 2 }).send(
      new SendEmailCommand({
        FromEmailAddress: from,
        Destination: { ToAddresses: to },
        ReplyToAddresses: [lead.email],
        Content: {
          Simple: {
            Subject: { Data: subject, Charset: "UTF-8" },
            Body: { Text: { Data: body, Charset: "UTF-8" } },
          },
        },
      }),
      { abortSignal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    return true;
  } catch (err) {
    console.error("[lead-alert] SES send failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    return false;
  }
}
