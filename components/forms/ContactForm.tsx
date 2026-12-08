"use client";

import { bookingConfig } from "@/config/booking";
import { useRef, useState } from "react";
import { recordContactConversion } from "@/lib/analytics/google-ads";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

const inputClass = "min-h-[50px] w-full rounded-xl border border-vet-deepTeal/20 bg-white px-3.5 text-sm text-vet-deepTeal outline-none transition placeholder:text-vet-muted/60 focus:border-vet-orange focus:ring-2 focus:ring-vet-orange/20 sm:px-4";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const submitting = useRef(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const formElement = e.currentTarget;
    setStatus("sending");
    setMessage("");
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Unable to send your inquiry.");
      setStatus("success");
      setMessage(data.message || "Your inquiry was sent successfully.");
      formElement.reset();
      recordContactConversion(window as Window & { gtag?: (...args: unknown[]) => void });
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unable to send your inquiry.");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form onSubmit={submit} className="rounded-[1.6rem] border border-vet-deepTeal/10 bg-vet-ivory/95 p-4 shadow-[0_22px_60px_rgba(18,63,61,.09)] sm:p-5 md:rounded-[2rem] md:p-7">
      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
        <Field label="Your Name" name="name" required />
        <Field label="Phone Number" name="phone" type="tel" required />
        <Field label="Email Address" name="email" type="email" required />
        <Select label="Preferred Contact Method" name="contactMethod" options={["Phone", "Email", "Either"]} />
        <Field label="Pet Name" name="petName" required />
        <Select label="Pet Type" name="petType" options={["Dog", "Cat", "Other"]} />
        <Field label="Pet Age" name="petAge" />
        <Field label="Number of Pets" name="petCount" type="number" min="1" />
        <Select label="Reason for Contact" name="reason" options={["General question", "New visit inquiry", "Existing appointment", "Medical concern", "Other"]} />
        <Select label="City" name="city" options={["Richmond", "Sugar Land", "Missouri City", "Katy", "Rosenberg", "Stafford", "Fulshear", "Houston", "Other"]} />
        <Field label="Preferred Date" name="preferredDate" type="date" />
        <Field label="Preferred Time" name="preferredTime" type="time" />
      </div>

      <label className="mt-4 block text-[13px] font-bold leading-5 text-vet-deepTeal sm:text-sm">
        Message / Tell Us What&apos;s Going On
        <textarea name="message" required rows={5} className={`${inputClass} mt-2 min-h-32 resize-y py-3`} placeholder="Tell us what you’ve noticed, what changed, and what concerns you most." />
      </label>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-vet-orange px-5 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(244,122,39,.22)] transition hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto sm:px-6">
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Send My Inquiry <ArrowRight className="h-4 w-4" />
        </button>
        <Link href={bookingConfig.url} className="text-center text-sm font-bold text-vet-richTeal underline-offset-4 hover:underline sm:text-left">Book Online Instead →</Link>
      </div>

      <p className="mt-4 text-center text-[13px] leading-5 text-vet-muted sm:text-left">Submitting this form does not automatically confirm an appointment.</p>
      {message ? <p role="status" className={`mt-3 rounded-xl px-4 py-3 text-sm font-semibold ${status === "success" ? "bg-vet-sage text-vet-deepTeal" : "bg-[#FFF0C8] text-vet-deepTeal"}`}>{message}</p> : null}
    </form>
  );
}

function Field({ label, name, type = "text", required, min }: { label: string; name: string; type?: string; required?: boolean; min?: string }) {
  return <label className="block text-[13px] font-bold leading-5 text-vet-deepTeal sm:text-sm">{label}{required ? <span className="text-vet-orange"> *</span> : null}<input name={name} type={type} required={required} min={min} className={`${inputClass} mt-1.5 sm:mt-2`} /></label>;
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return <label className="block text-[13px] font-bold leading-5 text-vet-deepTeal sm:text-sm">{label}<select name={name} className={`${inputClass} mt-1.5 sm:mt-2`} defaultValue=""><option value="" disabled>Select an option</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>;
}
