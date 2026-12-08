import Image from "next/image";
import { Check, Mail, Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";
import SectionReveal from "@/components/effects/SectionReveal";

const details = ["Your name", "Pet's name", "Appointment date", "Best callback number", "What you need help with"];

export default function ExistingAppointment() {
  return (
    <section className="bg-vet-sky py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-content items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.12fr_.58fr] lg:gap-10 xl:px-8">
        <SectionReveal className="text-center lg:text-left">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">Existing visits</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.45rem,8vw,3.25rem)] font-semibold leading-[.98] text-vet-deepTeal lg:mx-0 lg:text-[3.55rem]">Need Help With a Visit You&apos;ve Already Scheduled?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-vet-muted sm:text-base sm:leading-7 lg:mx-0">When you contact us about an existing appointment, these details help us respond efficiently:</p>

          <div className="mx-auto mt-5 grid max-w-2xl gap-2 sm:grid-cols-2 lg:mx-0">
            {details.map((detail) => <div key={detail} className="flex items-center gap-2 text-left text-sm font-semibold text-vet-deepTeal"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-vet-orange"><Check className="h-3.5 w-3.5" /></span>{detail}</div>)}
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] font-semibold leading-6 text-vet-deepTeal lg:mx-0">For time-sensitive appointment changes, calling may be the most direct contact option.</p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-deepTeal px-5 text-sm font-extrabold text-white"><Phone className="h-4 w-4" />Call Vetifaction</a>
            <a href={`mailto:${contactConfig.email}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-vet-deepTeal/20 bg-white px-5 text-sm font-extrabold text-vet-deepTeal"><Mail className="h-4 w-4" />Email Us</a>
          </div>
        </SectionReveal>

        <SectionReveal className="relative mx-auto h-44 w-44 sm:h-56 sm:w-56 lg:h-72 lg:w-full lg:max-w-[340px]">
          <div className="absolute inset-5 rounded-full bg-white/70 lg:inset-8" />
          <Image src="/images/contact/calendar-clock.webp" alt="Calendar and time icon" fill sizes="(min-width:1024px) 340px, 224px" className="object-contain drop-shadow-[0_18px_28px_rgba(18,63,61,.12)]" />
        </SectionReveal>
      </div>
    </section>
  );
}
