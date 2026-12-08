import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/effects/SectionReveal";
import { contactConfig } from "@/config/contact";

export default function OrangeContactStatement() {
  return (
    <section className="relative overflow-hidden bg-[#F47A27] py-14 text-vet-warmCream sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -left-24 top-4 h-56 w-56 rounded-full border-[26px] border-vet-gold/25 sm:h-64 sm:w-64" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-64 w-64 rounded-full bg-vet-aqua/20" />
      <div className="relative mx-auto max-w-content px-4 text-center sm:px-6 xl:px-8">
        <SectionReveal>
          <p className="font-display text-[11px] font-bold uppercase tracking-[.34em] text-vet-warmCream/90 sm:text-xs">Not sure where to start?</p>
          <h2 className="mx-auto mt-3 max-w-5xl font-display text-[clamp(2.8rem,10vw,4.4rem)] font-semibold leading-[.94] text-vet-warmCream lg:text-[4.9rem]">You Don&apos;t Need to Have the Right Words.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-6 text-vet-warmCream/90 sm:text-base sm:leading-7 lg:text-lg">Tell us what has changed, what you&apos;re seeing, and what concerns you most.</p>
        </SectionReveal>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 md:gap-4 lg:mt-9">
          {["NOTICE.", "SHARE.", "ASK.", "CONNECT."].map((word) => (
            <SectionReveal key={word} className="rounded-[1.35rem] border border-vet-warmCream/25 bg-vet-warmCream/10 px-2 py-5 backdrop-blur-sm sm:px-3 sm:py-6">
              <span className="font-display text-[1.8rem] font-semibold sm:text-[2.2rem] lg:text-[2.75rem]">{word}</span>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="mt-8 lg:mt-9">
          <p className="mx-auto max-w-3xl font-display text-[1.65rem] font-semibold leading-tight sm:text-[2rem] lg:text-[2.3rem]">We&apos;ll help you understand an appropriate next step.</p>
          <a href={`mailto:${contactConfig.email}`} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-vet-deepTeal px-6 text-sm font-extrabold text-vet-warmCream shadow-xl transition hover:-translate-y-0.5">Email Vetifaction <ArrowRight className="h-4 w-4" /></a>
        </SectionReveal>
      </div>
    </section>
  );
}
