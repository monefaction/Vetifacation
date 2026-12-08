import twilio from "twilio";
import { normalizeSmsPhone } from "@/lib/notifications/phone";
import { visitServiceLabel } from "@/lib/visit-request/labels";
import type { VisitRequestInput } from "@/lib/validation/visit-request";

function smsConfig() {
  return {
    sid: process.env.TWILIO_ACCOUNT_SID || null,
    token: process.env.TWILIO_AUTH_TOKEN || null,
    from: process.env.TWILIO_FROM_NUMBER ? normalizeSmsPhone(process.env.TWILIO_FROM_NUMBER) : null,
    owner: process.env.BUSINESS_NOTIFICATION_SMS ? normalizeSmsPhone(process.env.BUSINESS_NOTIFICATION_SMS) : null,
  };
}

export function isOwnerSmsConfigured() {
  const config = smsConfig();
  return Boolean(config.sid && config.token && config.from && config.owner);
}

export async function sendOwnerVisitRequestSms(input: VisitRequestInput, reference: string) {
  const config = smsConfig();
  if (!config.sid || !config.token || !config.from || !config.owner) return { sent: false, reason: "not-configured" } as const;
  const client = twilio(config.sid, config.token);
  await client.messages.create({
    from: config.from,
    to: config.owner,
    body: `Vetifaction request ${reference}: ${input.name}, ${input.petName}, ${visitServiceLabel(input.service)}, ${input.city}, ${input.preferredDate} ${input.preferredTime}. ${input.phone}`,
  });
  return { sent: true } as const;
}

export async function sendClientVisitRequestSms(input: VisitRequestInput, reference: string) {
  const config = smsConfig();
  const to = normalizeSmsPhone(input.phone);
  if (!input.smsConsent || !config.sid || !config.token || !config.from || !to) return { sent: false, reason: "not-configured-or-no-consent" } as const;
  const client = twilio(config.sid, config.token);
  await client.messages.create({
    from: config.from,
    to,
    body: `Vetifaction: we received your visit request for ${input.petName}. Ref ${reference}. This confirms the request only, not an appointment. Reply STOP to opt out.`,
  });
  return { sent: true } as const;
}
