import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";

export const googleAdsId = "AW-18592242134";
export const contactConversionDestination = "AW-18592242134/JdehCLPGuL8dENazvKFF";
export type ContactIntent = "vetifaction_phone_click" | "vetifaction_email_click" | "vetifaction_booking_click";

type TrackingWindow = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

// Match approved business destinations only, not emergency numbers, other
// external links, form fields, URL query strings or personal information.
export function classifyContactLink(href: string): ContactIntent | null {
  if (/^tel:/i.test(href)) {
    return href.slice(4).replace(/[^+\d]/g, "") === contactConfig.phoneE164 ? "vetifaction_phone_click" : null;
  }
  if (/^mailto:/i.test(href)) {
    return href.slice(7).split("?")[0].toLowerCase() === contactConfig.email.toLowerCase() ? "vetifaction_email_click" : null;
  }
  try {
    const target = new URL(href);
    const approved = new URL(bookingConfig.url);
    if (target.origin === approved.origin && target.pathname.replace(/\/$/, "") === approved.pathname.replace(/\/$/, "")) return "vetifaction_booking_click";
  } catch { /* Ignore relative and malformed links. */ }
  return null;
}

export function recordContactIntent(target: TrackingWindow, event: ContactIntent) {
  try {
    (target.dataLayer ||= []).push({ event });
  } catch { /* Tracking must never interfere with contact or booking. */ }
}

// Call only after the server confirms delivery. Never on page load or form click.
export function recordContactConversion(target: TrackingWindow) {
  try {
    if (typeof target.gtag === "function") {
      target.gtag("event", "conversion", { send_to: contactConversionDestination });
    }
  } catch { /* A blocked tag must never turn a successful inquiry into an error. */ }
}
