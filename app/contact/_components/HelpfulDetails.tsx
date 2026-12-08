import Image from "next/image";
import { Activity, BedDouble, ClipboardList, Clock3, Pill, Utensils } from "lucide-react";
import SectionReveal from "@/components/effects/SectionReveal";

const details = [
  ["What changed?", "Tell us what first made you concerned.", ClipboardList],
  ["When did it begin?", "A general timeline can provide useful context.", Clock3],
  ["Eating & drinking", "Share meaningful changes when relevant.", Utensils],
  ["Movement", "Mention changes in walking, standing, stairs, or activity.", Activity],
  ["Current medications", "Share medication names if known.", Pill],
  ["Existing medical information", "Let us know if recent veterinary information is available.", BedDouble],
] as const;

export default function HelpfulDetails() {
  return (
    <section className="relative overflow-hidden bg-vet-sage py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -right-24 -top-16 h-64 w-64 rounded-full bg-vet-aqua/10" />
      <div className="mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_260px]">
          <SectionReveal className="text-center lg:text-left">
            <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">Helpful details</p>
            <h2 className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.45rem,8vw,3.25rem)] font-semibold leading-[.98] text-vet-deepTeal lg:mx-0 lg:text-[3.55rem]">A Few Details Can Add Useful Context</h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-vet-muted sm:text-base sm:leading-7 lg:mx-0">Share what you know. Even a few simple details can help the team understand your message more clearly.</p>
          </SectionReveal>
          <SectionReveal className="relative mx-auto hidden h-44 w-60 lg:block">
            <Image src="/images/contact/pets.webp" alt="Dog and cat" fill sizes="240px" className="object-contain object-bottom drop-shadow-[0_15px_24px_rgba(18,63,61,.10)]" />
          </SectionReveal>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-6">
          {details.map(([t, c, I], i) => (
            <SectionReveal
              key={t}
              className={`rounded-[1.5rem] border border-vet-deepTeal/10 bg-white/80 p-5 shadow-[0_16px_36px_rgba(18,63,61,.055)] sm:p-6 lg:col-span-2 ${i === 1 || i === 4 ? "lg:translate-y-3" : ""}`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-vet-aqua/20 text-vet-richTeal sm:h-12 sm:w-12"><I className="h-5 w-5" /></span>
              <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-tight text-vet-deepTeal sm:text-[1.8rem]">{t}</h3>
              <p className="mt-2 text-[15.5px] leading-6 text-vet-muted">{c}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
