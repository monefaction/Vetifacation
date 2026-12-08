"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const steps = [
  {
    image: "/images/senior-care/journey-steps/step_01_schedule.webp",
    title: "Schedule a Visit",
    description: "Request an in-home appointment.",
  },
  {
    image: "/images/senior-care/journey-steps/step_02_evaluation.webp",
    title: "Comprehensive Evaluation",
    description: "Discuss changes, concerns, and goals for care.",
  },
  {
    image: "/images/senior-care/journey-steps/step_03_plan.webp",
    title: "Personalized Plan",
    description: "Receive tailored diagnostics, treatment options, and home care guidance.",
  },
  {
    image: "/images/senior-care/journey-steps/step_04_support.webp",
    title: "Ongoing Support",
    description: "Continued monitoring and adjustments as needed.",
  },
] as const;

export default function SeniorCareJourneySteps() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="senior-journey-title"
      className="relative isolate overflow-hidden bg-[#F47A27] px-3 py-6 sm:px-5 sm:py-7 lg:px-8 lg:py-7"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(255,255,255,.12),transparent_38%),linear-gradient(180deg,rgba(255,255,255,.035),transparent_70%)]" />

      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={320}
        height={320} sizes="190px"
        className="pointer-events-none absolute -left-9 -top-9 h-[130px] w-[130px] -rotate-[28deg] object-contain opacity-[.26] brightness-[2.4] saturate-0 sm:h-[170px] sm:w-[170px] lg:h-[190px] lg:w-[190px]"
      />
      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={320}
        height={320} sizes="190px"
        className="pointer-events-none absolute -right-10 -top-10 h-[130px] w-[130px] rotate-[154deg] object-contain opacity-[.26] brightness-[2.4] saturate-0 sm:h-[170px] sm:w-[170px] lg:h-[190px] lg:w-[190px]"
      />

      <div className="relative mx-auto w-full max-w-[1500px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-white/75" aria-hidden="true" />
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.15em] text-[#FFF8E9] sm:text-[10px] lg:text-[11px]">
              A Simple Path to Senior Care
            </p>
            <span className="hidden h-px w-8 bg-white/75 sm:block" aria-hidden="true" />
          </div>

          <h2
            id="senior-journey-title"
            className="mt-1.5 font-display text-[clamp(1.7rem,6vw,2.8rem)] font-semibold leading-[1.02] tracking-[-.025em] text-white sm:text-[clamp(2rem,4.2vw,3rem)] lg:text-[clamp(2.15rem,2.6vw,3.15rem)]"
          >
            Support for Every Stage of Your Pet&apos;s Journey.
          </h2>
        </motion.div>

        <div className="relative mx-auto mt-5 max-w-[1320px] sm:mt-6 lg:mt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[42px] hidden h-px bg-white/45 lg:block"
          />

          <div className="grid grid-cols-2 gap-x-2.5 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-6 xl:gap-8">
            {steps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.43, delay: reduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto grid h-[74px] place-items-center sm:h-[84px] lg:h-[88px]">
                  <Image
                    src={step.image}
                    alt=""
                    width={1254}
                    height={1254} sizes="170px"
                    className="h-[72px] w-auto max-w-[138px] object-contain drop-shadow-[0_7px_12px_rgba(102,52,16,.14)] sm:h-[82px] sm:max-w-[158px] lg:h-[86px] lg:max-w-[170px]"
                  />
                </div>

                <h3 className="mt-1.5 font-display text-[16px] font-semibold leading-[1.05] tracking-[-.015em] text-white sm:text-[18px] lg:text-[20px]">
                  {step.title}
                </h3>
                <p className="mx-auto mt-1.5 max-w-[230px] text-[12.5px] font-semibold leading-[1.38] text-[#FFF3DF] sm:text-[12px] lg:text-[12.5px] lg:leading-[1.42]">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
