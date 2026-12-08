"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Check, HeartPulse, LoaderCircle, LockKeyhole, MessageSquareText, PawPrint, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import FormError from "@/components/forms/FormError";
import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";
import FormSuccess from "@/components/forms/FormSuccess";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formConfig } from "@/config/forms";
import { visitRequestCities, visitRequestPetTypes, visitRequestServices, visitRequestTimeWindows } from "@/data/visit-request-options";
import { visitRequestFormSchema, type VisitRequestFormInput } from "@/lib/validation/visit-request";
import type { VisitRequestApiResponse } from "@/types/form";

function texasToday() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

const defaultValues: VisitRequestFormInput = {
  name: "",
  phone: "",
  email: "",
  petName: "",
  petType: "dog",
  service: "",
  city: "",
  preferredDate: "",
  preferredTime: "Flexible",
  message: "",
  smsConsent: false,
  website: "",
};


const fieldClass = "h-[3.25rem] rounded-xl border-[rgba(18,63,67,.15)] bg-white shadow-[0_1px_0_rgba(18,63,67,.03)] transition focus:border-[var(--vet-rich-teal)]";
const selectClass = "focus-ring h-[3.25rem] w-full appearance-none rounded-xl border border-[rgba(18,63,67,.15)] bg-white px-4 text-sm font-semibold text-[var(--vet-deep-teal)] shadow-[0_1px_0_rgba(18,63,67,.03)] transition focus:border-[var(--vet-rich-teal)]";

export default function VisitRequestForm() {
  const startedAtRef = useRef(Date.now());
  const requestIdRef = useRef<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [minDate, setMinDate] = useState("");
  const [success, setSuccess] = useState<VisitRequestApiResponse | null>(null);
  const form = useForm<VisitRequestFormInput>({ resolver: zodResolver(visitRequestFormSchema), defaultValues, mode: "onBlur" });
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = form;
  const messageLength = watch("message")?.length || 0;

  useEffect(() => { setMinDate(texasToday()); }, []);

  async function submit(values: VisitRequestFormInput) {
    setServerError(null);
    try {
      const response = await fetch("/api/visit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, startedAt: startedAtRef.current, requestId: (requestIdRef.current ||= crypto.randomUUID()) }),
      });
      const data = (await response.json()) as VisitRequestApiResponse;
      if (!response.ok || !data.ok || !data.reference) throw new Error(data.message || "Your request could not be sent.");
      setSuccess(data);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Your request could not be sent. Please try again.");
    }
  }

  function startAnother() {
    setSuccess(null);
    setServerError(null);
    startedAtRef.current = Date.now();
    requestIdRef.current = null;
    reset(defaultValues);
  }

  if (success?.ok && success.reference) {
    return <FormSuccess reference={success.reference} emailSent={Boolean(success.confirmations?.email)} smsSent={Boolean(success.confirmations?.sms)} onNewRequest={startAnother} />;
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="visit-website">Website</label><input id="visit-website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>

      <FormSection title="Your contact details" description="We'll use these details only to respond to this visit request and send requested transactional confirmations.">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField id="name" label="Your name" required error={errors.name?.message}><Input id="name" autoComplete="name" placeholder="Full name" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} /></FormField>
          <FormField id="phone" label="Phone number" required error={errors.phone?.message}><Input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(000) 000-0000" className={fieldClass} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} /></FormField>
          <FormField id="email" label="Email address" required error={errors.email?.message} className="md:col-span-2"><Input id="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} /></FormField>
        </div>
      </FormSection>

      <FormSection title="Tell us about your pet" description="Choose the closest service. Vetifaction can clarify the appropriate next step during follow-up.">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField id="petName" label="Pet name" required error={errors.petName?.message}><Input id="petName" autoComplete="off" placeholder="Pet's name" className={fieldClass} aria-invalid={Boolean(errors.petName)} {...register("petName")} /></FormField>
          <FormField id="petType" label="Pet type" required error={errors.petType?.message}><div className="relative"><select id="petType" className={selectClass} aria-invalid={Boolean(errors.petType)} {...register("petType")}>{visitRequestPetTypes.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><PawPrint className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vet-rich-teal)]" /></div></FormField>
          <FormField id="service" label="Service" required error={errors.service?.message} className="md:col-span-2"><div className="relative"><select id="service" className={selectClass} aria-invalid={Boolean(errors.service)} {...register("service")}><option value="" disabled>Select a service</option>{visitRequestServices.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><HeartPulse className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vet-rich-teal)]" /></div></FormField>
        </div>
      </FormSection>

      <FormSection title="Where and when" description="Preferred date and time help with planning but do not guarantee availability.">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField id="city" label="Service-area city" required error={errors.city?.message}><select id="city" className={selectClass} aria-invalid={Boolean(errors.city)} {...register("city")}><option value="" disabled>Select your city</option>{visitRequestCities.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></FormField>
          <FormField id="preferredDate" label="Preferred date" required error={errors.preferredDate?.message}><div className="relative"><Input id="preferredDate" type="date" min={minDate || undefined} className={`${fieldClass} pr-11`} aria-invalid={Boolean(errors.preferredDate)} {...register("preferredDate")} /><CalendarDays className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vet-rich-teal)]" /></div></FormField>
          <FormField id="preferredTime" label="Preferred time" required error={errors.preferredTime?.message} className="md:col-span-2"><select id="preferredTime" className={selectClass} aria-invalid={Boolean(errors.preferredTime)} {...register("preferredTime")}>{visitRequestTimeWindows.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></FormField>
        </div>
      </FormSection>

      <FormSection title="Anything else we should know?">
        <FormField id="message" label="Message" hint={`${messageLength}/${formConfig.maxMessageLength} characters`}><Textarea id="message" rows={5} maxLength={formConfig.maxMessageLength} placeholder="Symptoms, concerns, mobility needs, medications, or anything that may help Vetifaction understand the request." className="min-h-36 rounded-xl border-[rgba(18,63,67,.15)] bg-white" {...register("message")} /></FormField>
        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[rgba(18,63,67,.10)] bg-white p-4 transition hover:border-[rgba(8,124,122,.3)]">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--vet-rich-teal)]" {...register("smsConsent")} />
          <span><span className="flex items-center gap-2 text-sm font-extrabold text-[var(--vet-deep-teal)]"><MessageSquareText className="h-4 w-4 text-[var(--vet-rich-teal)]"/>Send me transactional SMS updates</span><span className="mt-1 block text-xs leading-5 text-[var(--vet-muted)]">I agree to receive SMS about this visit request at the number provided. Message/data rates may apply. Reply STOP to opt out. This is not marketing consent.</span></span>
        </label>
      </FormSection>

      {serverError ? <FormError message={serverError} /> : null}

      <div className="rounded-[1.5rem] bg-[var(--vet-deep-teal)] p-5 text-white md:flex md:items-center md:justify-between md:gap-6">
        <div className="flex gap-3"><LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vet-aqua)]"/><div><p className="text-[15.5px] font-extrabold">Secure visit request</p><p className="mt-1 max-w-xl text-[13px] leading-5 text-[var(--vet-sage)]">Submitting this form does not process a payment and is completely separate from the pricing calculator and payment flow.</p></div></div>
        <Button type="submit" size="lg" variant="accent" disabled={isSubmitting} className="mt-5 w-full rounded-full md:mt-0 md:w-auto">
          {isSubmitting ? <><LoaderCircle className="h-4 w-4 animate-spin"/>Sending securely…</> : <><Send className="h-4 w-4"/>Send visit request</>}
        </Button>
      </div>
      <p className="flex items-start gap-2 px-1 text-[13px] leading-5 text-[var(--vet-muted)]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vet-rich-teal)]"/>A successful submission confirms receipt for review only. Vetifaction will follow up regarding availability and next steps.</p>
    </form>
  );
}
