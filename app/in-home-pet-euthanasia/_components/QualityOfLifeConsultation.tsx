"use client";

import Image from "next/image";
import Link from "next/link";
import { bookingConfig } from "@/config/booking";
import { motion, useReducedMotion } from "motion/react";

const checklist = [
  "Comfort and pain",
  "Appetite and hydration",
  "Mobility",
  "Breathing",
  "Hygiene and toileting",
  "Sleep and rest",
  "Interaction and enjoyment",
  "Good days and difficult days",
  "Your family’s concerns",
] as const;

export default function QualityOfLifeConsultation() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reduceMotion
      ? undefined
      : { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="quality-of-life-consultation"
      className="relative isolate overflow-hidden bg-[#FFFDF8] px-3 py-6 sm:px-5 sm:py-7 lg:px-8 lg:py-8"
    >
      <Image
        src="/images/in-home-pet-euthanasia/quality-of-life/section-background.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover opacity-[0.11]"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,253,248,.96),rgba(255,252,247,.985))]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1180px]">
        <motion.header {...reveal(0)} className="mx-auto max-w-[900px] text-center">
          <div className="mb-1.5 flex items-center justify-center gap-2 text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-[#F45B24] sm:text-[0.66rem]">
            <span className="h-px w-7 bg-[#F45B24]" aria-hidden="true" />
            Clarity Without Pressure
            <span className="h-px w-7 bg-[#F45B24]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-[1.78rem] font-semibold leading-[0.95] tracking-[-0.03em] text-[#0F4C79] sm:text-[2.15rem] lg:text-[2.45rem]">
            You Don&apos;t Have to Make the Decision
            <span className="block">Before You Ask for Help.</span>
          </h2>

          <p className="mx-auto mt-2 max-w-[790px] text-[14.5px] font-medium leading-[1.35] text-[#2A6176] sm:text-[0.82rem] lg:text-[0.86rem]">
            A quality-of-life consultation is an opportunity to talk through your pet&apos;s condition before deciding what comes next.
          </p>
          <p className="mt-0.5 text-[13.5px] font-bold leading-5 text-[#527583] sm:text-[12.5px]">
            The conversation may include:
          </p>
        </motion.header>

        <div className="mt-3.5 grid items-start gap-3 lg:grid-cols-[1.65fr_.86fr] lg:gap-4">
          <div>
            <motion.div
              {...reveal(0.05)}
              className="relative overflow-hidden rounded-[20px] border border-[#EDE7DE] bg-white/95 px-4 py-3.5 shadow-[0_10px_24px_rgba(21,76,93,.07)] sm:px-5 sm:py-4 lg:px-6 lg:py-4"
            >
              <Image
                src="/images/in-home-pet-euthanasia/quality-of-life/cream-card.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="pointer-events-none -z-10 object-cover opacity-[0.2]"
              />

              <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2 sm:gap-x-7 lg:gap-x-8">
                {checklist.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      reduceMotion
                        ? undefined
                        : { duration: 0.28, delay: 0.07 + index * 0.025 }
                    }
                    className="flex min-h-[24px] items-center gap-2"
                  >
                    <Image
                      src="/images/in-home-pet-euthanasia/quality-of-life/checkmark.webp"
                      alt=""
                      width={24}
                      height={24} sizes="20px"
                      className="h-[18px] w-[18px] shrink-0 object-contain sm:h-5 sm:w-5"
                    />
                    <span className="text-[0.72rem] font-bold leading-[1.18] text-[#15546C] sm:text-[0.78rem] lg:text-[0.8rem]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-2.5 border-t border-[#EAE4DB] pt-2 text-[0.64rem] font-medium leading-[1.35] text-[#5B7882] sm:text-[0.7rem]">
                <span>The goal is not to push you toward euthanasia. </span>
                <span className="font-semibold text-[#2A6176]">
                  It is to help you understand the situation more clearly.
                </span>
              </div>
            </motion.div>

            <motion.div {...reveal(0.14)} className="mt-2.5 flex justify-center lg:justify-start lg:pl-[18%]">
              <Link
                href={bookingConfig.url}
                className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#F45B24] px-5 py-2.5 text-center text-[0.76rem] font-extrabold text-white shadow-[0_9px_20px_rgba(244,91,36,.2)] transition hover:-translate-y-0.5 hover:bg-[#F47A27] sm:w-auto sm:min-w-[290px] sm:text-[0.8rem]"
              >
                <Image
                  src="/images/in-home-pet-euthanasia/quality-of-life/calendar-icon.webp"
                  alt=""
                  width={24}
                  height={24} sizes="20px"
                  className="h-[18px] w-[18px] shrink-0 object-contain sm:h-5 sm:w-5"
                />
                Schedule a Quality-of-Life Consultation
                <span aria-hidden="true" className="text-base leading-none">→</span>
              </Link>
            </motion.div>
          </div>

          <motion.aside
            {...reveal(0.1)}
            className="relative min-h-[178px] overflow-hidden rounded-[20px] border border-[#D5EBE8] bg-[#EAF8F6] px-5 py-4 shadow-[0_10px_24px_rgba(16,93,103,.07)] sm:px-6 lg:min-h-[205px] lg:px-6 lg:py-4.5"
          >
            <Image
              src="/images/in-home-pet-euthanasia/quality-of-life/aqua-card.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="pointer-events-none -z-10 object-cover opacity-[0.3]"
            />
            <div
              className="absolute bottom-4 left-0 top-4 w-[2px] rounded-full bg-[#F45B24]"
              aria-hidden="true"
            />

            <h3 className="font-display text-[1.34rem] font-semibold leading-[0.98] tracking-[-0.02em] text-[#0F4C79] sm:text-[1.55rem] lg:text-[1.68rem]">
              Age alone is not a reason for euthanasia.
            </h3>
            <h4 className="mt-1.5 font-display text-[1.02rem] font-semibold leading-[1.02] text-[#0F4C79] sm:text-[1.12rem] lg:text-[1.18rem]">
              A diagnosis alone is not a reason either.
            </h4>
            <p className="mt-2.5 text-[13.5px] font-medium leading-[1.4] text-[#2D6477] sm:text-[12.5px] lg:text-[13px]">
              The decision should consider the individual pet&apos;s medical condition, comfort, quality of life, available care options, veterinary assessment, and your family&apos;s informed choice.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
