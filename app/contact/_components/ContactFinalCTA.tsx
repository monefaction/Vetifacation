import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import SectionReveal from "@/components/effects/SectionReveal";

export default function ContactFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F47A27] text-vet-warmCream">
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-vet-aqua/20" />
      <div className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full border-[24px] border-vet-gold/25" />

      <div className="relative mx-auto grid max-w-content items-end gap-5 px-4 pt-12 sm:px-6 sm:pt-14 md:grid-cols-[1.15fr_.65fr] md:gap-8 lg:min-h-[430px] lg:pt-16 xl:px-8">
        <SectionReveal className="z-10 pb-8 text-center md:pb-12 md:text-left lg:pb-14">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-warmCream/90 sm:text-xs">Still have questions?</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.65rem,9vw,4rem)] font-semibold leading-[.96] text-vet-warmCream md:mx-0 lg:text-[4.45rem]">Tell Us What&apos;s Going On With Your Pet.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-6 text-vet-warmCream/90 sm:text-base sm:leading-7 md:mx-0">Start with what you&apos;ve noticed. We&apos;ll help you find the right next step.</p>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-3 md:flex md:flex-wrap">
            <a href={`mailto:${contactConfig.email}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-warmCream px-5 text-sm font-extrabold text-vet-deepTeal shadow-[0_12px_28px_rgba(0,0,0,.12)]"><Mail className="h-4 w-4" />Email Vetifaction</a>
            <Link href={bookingConfig.url} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-deepTeal px-5 text-sm font-extrabold text-vet-warmCream"><CalendarDays className="h-4 w-4" />Book an Appointment</Link>
            <a href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-vet-warmCream/30 bg-white/10 px-5 text-sm font-extrabold text-vet-warmCream"><Phone className="h-4 w-4" />Call Vetifaction</a>
          </div>
          <p className="mt-6 font-display text-lg font-semibold tracking-wide text-vet-warmCream sm:text-xl">Care. Comfort. Compassion. Unleashed.</p>
        </SectionReveal>

        <SectionReveal className="relative mx-auto h-52 w-full max-w-[330px] self-end sm:h-64 md:h-[350px] md:max-w-[390px] lg:h-[390px]">
          <div className="absolute bottom-2 left-1/2 h-[62%] w-[92%] -translate-x-1/2 rounded-[48%] bg-vet-warmCream/20" />
          <Image src="/images/contact/dog.webp" alt="Friendly dog" fill sizes="(min-width:768px) 34vw, 330px" className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(90,35,12,.18)]" />
        </SectionReveal>
      </div>
    </section>
  );
}
