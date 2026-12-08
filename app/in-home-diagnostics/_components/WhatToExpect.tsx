"use client";

import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  FileCheck2,
  Microscope,
  Stethoscope,
  TestTube2,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const steps = [
  {
    number: "1",
    title: "Schedule the Visit",
    text: "Book an available in-home appointment and share the reason for testing, current symptoms, and relevant medical information.",
    icon: CalendarDays,
    accent: "#1699C6",
    badge: "bg-[#1699C6]",
    glow: "bg-[#DDF4FB]",
  },
  {
    number: "2",
    title: "Assess the Patient",
    text: "The veterinary team reviews history, current concerns, and the diagnostic questions the visit needs to answer.",
    icon: Stethoscope,
    accent: "#168665",
    badge: "bg-[#168665]",
    glow: "bg-[#DFF4EA]",
  },
  {
    number: "3",
    title: "Collect What Is Needed",
    text: "Appropriate blood, urine, stool, skin, ear, cytology, or other samples are collected when clinically suitable.",
    icon: TestTube2,
    accent: "#F47A27",
    badge: "bg-vet-orange",
    glow: "bg-[#FFE8D8]",
  },
  {
    number: "4",
    title: "Process the Samples",
    text: "Samples that need laboratory analysis are submitted through the appropriate veterinary laboratory process.",
    icon: Microscope,
    accent: "#147CB0",
    badge: "bg-[#147CB0]",
    glow: "bg-[#DDEFF8]",
  },
  {
    number: "5",
    title: "Review the Results",
    text: "The veterinarian interprets the findings and discusses treatment, monitoring, additional diagnostics, or referral when appropriate.",
    icon: FileCheck2,
    accent: "#159A68",
    badge: "bg-[#159A68]",
    glow: "bg-[#DEF3E8]",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhatToExpect() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="diagnostics-visit-process-title"
      className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFF9F0] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(244,122,39,.055),transparent_25%),radial-gradient(circle_at_88%_100%,rgba(84,203,209,.06),transparent_28%)]" />

      <div className="relative mx-auto w-full max-w-[1780px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.5, ease }}
          className="mx-auto max-w-[1050px] text-center"
        >
          <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.25em] text-vet-orange sm:text-[10px] lg:text-[11px]">
            How the Visit Works
          </p>
          <h2
            id="diagnostics-visit-process-title"
            className="mt-1.5 font-display text-[clamp(1.95rem,6vw,3.05rem)] font-semibold leading-[.98] tracking-[-.03em] text-vet-deepTeal lg:text-[clamp(2.35rem,2.8vw,3.3rem)]"
          >
            From Collection to Clarity
          </h2>
          <p className="mx-auto mt-2.5 max-w-[860px] text-[13.5px] font-medium leading-[1.45] text-vet-body sm:text-[13px] lg:text-[13px] lg:leading-5">
            A simple, streamlined process designed around your pet&apos;s comfort and care.
          </p>
        </motion.header>

        <div className="mt-4 lg:mt-7">
          {/* Desktop: one compact 5-step row, like the supplied reference. */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-center lg:gap-2.5 xl:gap-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="contents">
                  <motion.article
                    initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07, ease }}
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className="group relative flex min-h-[210px] flex-col items-center overflow-hidden rounded-[1.2rem] border border-vet-deepTeal/10 bg-white/[.88] px-3 pb-4 pt-3.5 text-center shadow-[0_10px_28px_rgba(29,77,73,.07)] xl:min-h-[220px] xl:px-4"
                  >
                    <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full ${step.glow} opacity-80 blur-lg md:blur-2xl`} />

                    <div className="relative flex w-full items-start justify-center">
                      <span className={`absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full ${step.badge} text-[13px] font-black text-white shadow-sm`}>
                        {step.number}
                      </span>
                      <motion.div
                        animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -3, 0] }}
                        transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4.8 + index * 0.15, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                        className="grid h-16 w-16 place-items-center rounded-[1rem] bg-[#F7FBFA]"
                      >
                        <Icon size={38} strokeWidth={2.2} color={step.accent} aria-hidden="true" />
                      </motion.div>
                    </div>

                    <h3 className="mt-3 font-display text-[1.22rem] font-semibold leading-[1.02] text-vet-deepTeal xl:text-[1.34rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] font-semibold leading-[1.42] text-vet-muted xl:text-[12px]">
                      {step.text}
                    </p>
                  </motion.article>

                  {index < steps.length - 1 ? (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, x: -5 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.65 }}
                      transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.22 + index * 0.07 }}
                      className="grid h-10 w-8 place-items-center text-vet-deepTeal/80 xl:w-10"
                      aria-hidden="true"
                    >
                      <ArrowRight size={25} strokeWidth={2.4} />
                    </motion.div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Tablet: compact grid; mobile: a clear vertical care journey. */}
          <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:hidden">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;
              return (
                <motion.div
                  key={step.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.43, delay: reduceMotion ? 0 : index * 0.055, ease }}
                  className={`relative ${isLast ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.375rem)]" : ""}`}
                >
                  <article className="relative flex min-h-[142px] items-center gap-3 overflow-hidden rounded-[1.05rem] border border-vet-deepTeal/10 bg-white/90 px-3.5 py-3.5 shadow-[0_8px_22px_rgba(29,77,73,.06)] sm:min-h-[154px] sm:flex-col sm:justify-center sm:text-center">
                    <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full ${step.glow} opacity-75 blur-lg md:blur-2xl`} />
                    <div className="relative shrink-0">
                      <span className={`absolute -left-1 -top-1 z-10 grid h-7 w-7 place-items-center rounded-full ${step.badge} text-[11px] font-black text-white shadow-sm`}>
                        {step.number}
                      </span>
                      <div className="grid h-16 w-16 place-items-center rounded-[.9rem] bg-[#F7FBFA] sm:h-[70px] sm:w-[70px]">
                        <Icon size={32} strokeWidth={2.2} color={step.accent} aria-hidden="true" />
                      </div>
                    </div>

                    <div className="relative min-w-0 sm:mt-1">
                      <h3 className="font-display text-[1.12rem] font-semibold leading-[1.04] text-vet-deepTeal sm:text-[1.25rem]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] font-semibold leading-[1.4] text-vet-muted sm:text-[12px]">
                        {step.text}
                      </p>
                    </div>
                  </article>

                  {!isLast ? (
                    <div className="flex justify-center py-1 sm:hidden" aria-hidden="true">
                      <ArrowDown size={20} className="text-vet-deepTeal/[.65]" />
                    </div>
                  ) : null}
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mx-auto mt-4 max-w-[1000px] text-center text-[12.5px] font-semibold leading-[1.45] text-vet-muted sm:text-[12px] lg:mt-5 lg:text-[12.5px]"
        >
          Many routine laboratory results may be available in approximately 24–72 hours, depending on the test and laboratory. Specialized testing may take longer.
        </motion.p>
      </div>
    </section>
  );
}
