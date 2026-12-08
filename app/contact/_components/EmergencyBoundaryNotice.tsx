import Image from "next/image";
import SectionReveal from "@/components/effects/SectionReveal";

export default function EmergencyBoundaryNotice() {
  return (
    <section className="bg-[#F4C85A]/30 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-content items-center gap-7 px-4 sm:px-6 md:grid-cols-[190px_1fr] md:gap-8 lg:grid-cols-[230px_1fr] lg:gap-10 xl:px-8">
        <SectionReveal className="relative mx-auto h-36 w-36 sm:h-44 sm:w-44 md:h-48 md:w-48 lg:h-56 lg:w-56">
          <div className="absolute inset-4 rounded-full bg-vet-warmCream/70" />
          <Image src="/images/contact/emergency.webp" alt="Veterinary emergency symbol" fill sizes="(min-width:1024px) 224px, 192px" className="object-contain drop-shadow-[0_18px_28px_rgba(18,63,61,.10)]" />
        </SectionReveal>

        <SectionReveal className="text-center md:text-left">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">Important</p>
          <h2 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2.35rem,7.8vw,3.2rem)] font-semibold leading-[.98] text-vet-deepTeal md:mx-0 lg:text-[3.45rem]">Some Situations Need Immediate Hospital-Level Care</h2>
          <div className="mx-auto mt-4 max-w-4xl space-y-2.5 text-sm leading-6 text-vet-deepTeal/80 sm:text-base sm:leading-7 md:mx-0">
            <p><strong className="font-extrabold text-vet-deepTeal">Vetifaction is not a 24-hour emergency hospital.</strong> We provide mobile in-home veterinary services.</p>
            <p>Do not use the online contact form as a substitute for immediate emergency care.</p>
            <p>If your pet appears to be experiencing a potentially life-threatening emergency or requires hospital-level treatment, seek an appropriate emergency veterinary facility rather than waiting for an online response.</p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
