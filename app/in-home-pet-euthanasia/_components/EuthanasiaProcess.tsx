"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Heart,
  Leaf,
  MessageCircle,
  Sparkles,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";

type ProcessStep = {
  number: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  tone: "aqua" | "orange" | "sage";
};

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Arrival & Conversation",
    copy: "The veterinarian meets with your family, reviews the situation, and leaves time for questions.",
    icon: MessageCircle,
    tone: "aqua",
  },
  {
    number: "02",
    title: "Veterinary Assessment",
    copy: "Your pet is evaluated to confirm whether euthanasia is an appropriate option in the individual circumstances.",
    icon: Stethoscope,
    tone: "orange",
  },
  {
    number: "03",
    title: "Comfort & Sedation",
    copy: "What to expect is explained before proceeding. Comfort-focused medication may be used when medically appropriate.",
    icon: Sparkles,
    tone: "sage",
  },
  {
    number: "04",
    title: "Euthanasia",
    copy: "The veterinarian guides your family through the procedure using the clinical approach appropriate to your pet.",
    icon: Heart,
    tone: "aqua",
  },
  {
    number: "05",
    title: "Private Family Time",
    copy: "Where circumstances allow, your family can have private time with your pet afterward without feeling rushed.",
    icon: Users,
    tone: "orange",
  },
];

const tones = {
  aqua: {
    ring: "bg-[#E3F6F3] text-[#0D6D70] ring-[#CAEAE5]",
    number: "bg-[#EAF8F6] text-[#0D6D70]",
    dot: "bg-[#47B7B0]",
  },
  orange: {
    ring: "bg-[#FFF0E5] text-[#F47A27] ring-[#F9D7BF]",
    number: "bg-[#FFF2E8] text-[#D95C12]",
    dot: "bg-[#F47A27]",
  },
  sage: {
    ring: "bg-[#EDF4E7] text-[#66824F] ring-[#D9E8CB]",
    number: "bg-[#F0F6EB] text-[#5E7B49]",
    dot: "bg-[#89A96E]",
  },
} as const;

export default function EuthanasiaProcess() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reduceMotion
      ? undefined
      : { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="euthanasia-process"
      className="relative overflow-hidden bg-[#F9F4E8] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-11"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-6 h-56 w-56 rounded-full bg-[#DDF3EF]/55 blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-2 h-52 w-52 rounded-full bg-[#F9D8BF]/45 blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto max-w-[1220px]">
        <motion.header {...reveal(0)} className="mx-auto max-w-[880px] text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-[#F47A27] sm:text-[0.68rem]">
            <span className="h-px w-7 bg-[#F47A27]" aria-hidden="true" />
            Knowing What to Expect Can Reduce Fear
            <span className="h-px w-7 bg-[#F47A27]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-[1.92rem] font-semibold leading-[0.96] tracking-[-0.03em] text-[#0F4C79] sm:text-[2.35rem] lg:text-[2.75rem]">
            A Calm, Guided Process
            <span className="block">From Arrival Through Aftercare</span>
          </h2>
        </motion.header>

        <div className="mt-6 hidden lg:block">
          <div className="relative grid grid-cols-5 gap-3 xl:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const tone = tones[step.tone];

              return (
                <motion.div
                  key={step.number}
                  {...reveal(0.04 + index * 0.05)}
                  className="relative min-w-0"
                >
                  <article className="group relative flex min-h-[220px] h-full flex-col items-center rounded-[24px] border border-[#E6E1D8] bg-white/95 px-4 pb-5 pt-4 text-center shadow-[0_12px_28px_rgba(24,76,86,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(24,76,86,.1)] motion-reduce:transform-none motion-reduce:transition-none">
                    <div className="flex w-full items-center justify-between">
                      <span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[0.62rem] font-extrabold tracking-[0.06em] ${tone.number}`}>
                        {step.number}
                      </span>
                      <span className={`h-2 w-2 rounded-full ${tone.dot}`} aria-hidden="true" />
                    </div>

                    <div className={`mt-1.5 grid h-[66px] w-[66px] place-items-center rounded-full ring-1 ${tone.ring}`}>
                      <Icon strokeWidth={1.8} className="h-7 w-7" aria-hidden="true" />
                    </div>

                    <h3 className="mt-3 font-display text-[1.2rem] font-semibold leading-[1.02] tracking-[-0.018em] text-[#0F4C79] xl:text-[1.3rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] font-medium leading-[1.42] text-[#52717D] xl:text-[12.5px]">
                      {step.copy}
                    </p>
                  </article>

                  {index < steps.length - 1 ? (
                    <div
                      className="pointer-events-none absolute -right-[15px] top-[104px] z-10 grid h-7 w-7 place-items-center rounded-full border border-[#E4DDD4] bg-[#FFFDF8] text-[#F47A27] shadow-[0_4px_10px_rgba(20,71,80,.08)] xl:-right-[18px]"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </div>
                  ) : null}
                </motion.div>
              );
            })}
          </div>

          <motion.div {...reveal(0.34)} className="mt-4">
            <article className="relative overflow-hidden rounded-[24px] border border-[#CBE6E1] bg-[#E7F6F3] px-6 py-4 shadow-[0_10px_26px_rgba(20,90,94,.07)]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-[#F47A27]"
              />
              <div className="grid items-center gap-4 md:grid-cols-[auto_1fr_auto]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2 text-[0.66rem] font-extrabold tracking-[0.06em] text-[#F47A27] shadow-sm">
                    06
                  </span>
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#0D6D70] ring-1 ring-[#C9E7E1]">
                    <Leaf className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </div>
                </div>
                <div className="min-w-0 text-center md:text-left">
                  <h3 className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.02em] text-[#0F4C79]">
                    Aftercare
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium leading-[1.4] text-[#3C6B76]">
                    Vetifaction can help coordinate the aftercare arrangement your family selected.
                  </p>
                </div>
                <div className="hidden items-center gap-2 text-[0.66rem] font-extrabold uppercase tracking-[0.09em] text-[#0D6D70] md:flex">
                  <span className="h-px w-9 bg-[#8ACCC3]" aria-hidden="true" />
                  Gentle guidance through the final step
                </div>
              </div>
            </article>
          </motion.div>
        </div>

        <div className="mx-auto mt-6 max-w-[720px] lg:hidden">
          <div className="relative space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0">
            <div
              aria-hidden="true"
              className="absolute bottom-[58px] left-[22px] top-[24px] w-px bg-[linear-gradient(to_bottom,#8ACCC3,#F4B184,#8ACCC3)] sm:left-[25px] md:hidden"
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const tone = tones[step.tone];
              return (
                <motion.article
                  key={step.number}
                  {...reveal(0.03 + index * 0.04)}
                  className="relative grid grid-cols-[46px_1fr] gap-3 rounded-[20px] border border-[#E6E1D8] bg-white/95 p-3.5 shadow-[0_9px_22px_rgba(24,76,86,.06)] sm:grid-cols-[52px_1fr] sm:p-4"
                >
                  <div className="relative z-10 flex flex-col items-center gap-1.5">
                    <span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-[0.6rem] font-extrabold tracking-[0.05em] ${tone.number}`}>
                      {step.number}
                    </span>
                    <div className={`grid h-9 w-9 place-items-center rounded-full ring-1 sm:h-10 sm:w-10 ${tone.ring}`}>
                      <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                  </div>
                  <div className="min-w-0 self-center py-0.5">
                    <h3 className="font-display text-[1.1rem] font-semibold leading-[1.02] tracking-[-0.015em] text-[#0F4C79] sm:text-[1.25rem]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] font-medium leading-[1.4] text-[#52717D] sm:text-[13px]">
                      {step.copy}
                    </p>
                  </div>
                </motion.article>
              );
            })}

            <motion.article
              {...reveal(0.28)}
              className="relative grid grid-cols-[46px_1fr] gap-3 overflow-hidden rounded-[20px] border border-[#CBE6E1] bg-[#E7F6F3] p-3.5 shadow-[0_9px_22px_rgba(20,90,94,.07)] sm:grid-cols-[52px_1fr] sm:p-4 md:col-span-2"
            >
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#F47A27]" />
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white px-1.5 text-[0.6rem] font-extrabold tracking-[0.05em] text-[#F47A27] shadow-sm">
                  06
                </span>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0D6D70] ring-1 ring-[#C9E7E1] sm:h-10 sm:w-10">
                  <Leaf className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.9} aria-hidden="true" />
                </div>
              </div>
              <div className="min-w-0 self-center py-0.5">
                <h3 className="font-display text-[1.1rem] font-semibold leading-[1.02] tracking-[-0.015em] text-[#0F4C79] sm:text-[1.25rem]">
                  Aftercare
                </h3>
                <p className="mt-1.5 text-[14.5px] font-medium leading-[1.4] text-[#3C6B76] sm:text-[13px]">
                  Vetifaction can help coordinate the aftercare arrangement your family selected.
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
