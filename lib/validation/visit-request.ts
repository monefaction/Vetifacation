import { z } from "zod";
import { formConfig } from "@/config/forms";
import { serviceAreas } from "@/data/locations";
import { visitRequestServices } from "@/data/visit-request-options";
import { petTypes, preferredTimeWindows } from "@/types/form";

const serviceValues: readonly string[] = visitRequestServices.map((service) => service.value);
const cityValues: readonly string[] = [...serviceAreas];

function isRealIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export const visitRequestFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long.").regex(/^[^\r\n]+$/, "Name contains invalid characters."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(32, "Phone number is too long.").regex(/^[^\r\n]+$/, "Phone number contains invalid characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(180, "Email is too long."),
  petName: z.string().trim().min(1, "Please enter your pet's name.").max(80, "Pet name is too long.").regex(/^[^\r\n]+$/, "Pet name contains invalid characters."),
  petType: z.enum(petTypes),
  service: z.string().refine((value) => serviceValues.includes(value), "Please choose a service."),
  city: z.string().refine((value) => cityValues.includes(value), "Please choose a service-area city."),
  preferredDate: z.string().refine(isRealIsoDate, "Please choose a valid preferred date."),
  preferredTime: z.enum(preferredTimeWindows),
  message: z.string().trim().max(formConfig.maxMessageLength, `Message must be ${formConfig.maxMessageLength} characters or fewer.`),
  smsConsent: z.boolean(),
  website: z.string().max(0, "Invalid submission."),
});

export const visitRequestSchema = visitRequestFormSchema.extend({
  startedAt: z.number().int().positive(),
  requestId: z.string().uuid(),
});

export type VisitRequestFormInput = z.infer<typeof visitRequestFormSchema>;
export type VisitRequestInput = z.infer<typeof visitRequestSchema>;

export function getTexasDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function validateVisitRequestTiming(input: VisitRequestInput, now = Date.now()) {
  const age = now - input.startedAt;
  if (age < formConfig.minimumHumanFillMs) return "Please review the form and submit again.";
  if (age > formConfig.maximumFormAgeMs) return "This form has been open for too long. Please refresh and submit again.";
  if (input.preferredDate < getTexasDateString(new Date(now))) return "Preferred date cannot be in the past.";
  return null;
}
