import { CheckCircle2, MessageSquareText, Search, Waypoints } from "lucide-react";
import SectionReveal from "@/components/effects/SectionReveal";

const steps = [
  ["01", "We Receive Your Message", "Your inquiry gives the team initial context.", MessageSquareText],
  ["02", "We Review It", "The information helps us understand the reason you’re reaching out.", Search],
  ["03", "We Connect", "Vetifaction contacts you using the information you’ve provided.", Waypoints],
  ["04", "We Help Determine the Next Step", "If an in-home visit is appropriate, available scheduling options can be discussed or accessed through the booking system.", CheckCircle2],
] as const;

export default function ContactJourney() {
  return (
    <section className="bg-vet-warmCream py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <SectionReveal className="mx-auto max-w-4xl text-center">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">From message to next step</p>
          <h2 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2.45rem,8vw,3.25rem)] font-semibold leading-[.98] text-vet-deepTeal lg:text-[3.55rem]">Clear Communication From the Beginning</h2>
        </SectionReveal>

        <div className="relative mt-8 grid gap-3.5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-4">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-vet-aqua/50 lg:block" />
          {steps.map(([n, t, c, I]) => (
            <SectionReveal key={n} className="relative flex min-h-[220px] flex-col rounded-[1.5rem] border border-vet-deepTeal/10 bg-white p-5 shadow-[0_16px_38px_rgba(18,63,61,.055)] lg:min-h-[248px]">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-vet-deepTeal font-display text-lg font-semibold text-white sm:h-14 sm:w-14 lg:h-14 lg:w-14 lg:text-xl">{n}</span>
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-vet-orange/10 text-vet-orange"><I className="h-5 w-5" /></span>
              </div>
              <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-[1.05] text-vet-deepTeal lg:text-[1.8rem]">{t}</h3>
              <p className="mt-2 text-[15.5px] leading-6 text-vet-muted">{c}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
