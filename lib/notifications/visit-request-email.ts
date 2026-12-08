import { Resend } from "resend";
import { clientVisitRequestEmailHtml, ownerVisitRequestEmailHtml } from "@/lib/notifications/visit-request-templates";
import { petTypeLabel, visitServiceLabel } from "@/lib/visit-request/labels";
import type { VisitRequestInput } from "@/lib/validation/visit-request";

function emailConfig() {
  return {
    key: process.env.RESEND_API_KEY || null,
    from: process.env.VISIT_REQUEST_EMAIL_FROM || process.env.PAYMENT_EMAIL_FROM || null,
    owner: process.env.BUSINESS_NOTIFICATION_EMAIL || null,
  };
}

export function isVisitRequestEmailConfigured() {
  const config = emailConfig();
  return Boolean(config.key && config.from && config.owner);
}

export async function sendOwnerVisitRequestEmail(input: VisitRequestInput, reference: string) {
  const config = emailConfig();
  if (!config.key || !config.from || !config.owner) return { sent: false, reason: "not-configured" } as const;
  const resend = new Resend(config.key);
  const result = await resend.emails.send(
    {
      from: config.from,
      to: config.owner,
      subject: `New visit request — ${input.petName} · ${input.city}`,
      html: ownerVisitRequestEmailHtml(input, reference),
      text: [
        `New Vetifaction visit request (${reference})`,
        `Client: ${input.name}`,
        `Phone: ${input.phone}`,
        `Email: ${input.email}`,
        `Pet: ${input.petName} (${petTypeLabel(input.petType)})`,
        `Service: ${visitServiceLabel(input.service)}`,
        `City: ${input.city}`,
        `Preferred date: ${input.preferredDate}`,
        `Preferred time: ${input.preferredTime}`,
        `SMS consent: ${input.smsConsent ? "Yes" : "No"}`,
        input.message ? `Message: ${input.message}` : "",
      ].filter(Boolean).join("\n"),
    },
    { idempotencyKey: `visit-owner-${input.requestId}` },
  );
  if (result.error) throw new Error(result.error.message || "Owner visit-request email failed.");
  return { sent: true } as const;
}

export async function sendClientVisitRequestEmail(input: VisitRequestInput, reference: string) {
  const config = emailConfig();
  if (!config.key || !config.from) return { sent: false, reason: "not-configured" } as const;
  const resend = new Resend(config.key);
  const result = await resend.emails.send(
    {
      from: config.from,
      to: input.email,
      subject: `Vetifaction visit request received — ${reference}`,
      html: clientVisitRequestEmailHtml(input, reference),
      text: `Hello ${input.name},\n\nYour Vetifaction visit request has been received for review. This is not a guaranteed appointment time.\n\nReference: ${reference}\nPet: ${input.petName}\nService: ${visitServiceLabel(input.service)}\nCity: ${input.city}\nPreferred date: ${input.preferredDate}\nPreferred time: ${input.preferredTime}\n\nVetifaction PLLC`,
    },
    { idempotencyKey: `visit-client-${input.requestId}` },
  );
  if (result.error) throw new Error(result.error.message || "Client visit-request email failed.");
  return { sent: true } as const;
}
