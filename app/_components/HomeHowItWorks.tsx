"use client";

import Image from "next/image";
import { CalendarDays, Home, PawPrint, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { homeProcess } from "@/data/how-it-works";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";
import {
  premiumCopyReveal,
  premiumEyebrowReveal,
  premiumHeadingReveal,
  premiumIconReveal,
  premiumStagger,
  premiumStepReveal,
} from "@/components/effects/premiumMotion";

const viewport = { once: true, amount: 0.2 } as const;

const stepIcons = [PawPrint, CalendarDays, Home] as const;

const stepThemes = [
  {
    iconWrap: "bg-vet-sky text-vet-richTeal",
    step: "text-black",
    accent: "bg-[#A9A08F]",
  },
  {
    iconWrap: "bg-vet-warmCream text-vet-orange",
    step: "text-black",
    accent: "bg-[#922D05]",
  },
  {
    iconWrap: "bg-vet-sage text-vet-deepTeal",
    step: "text-black",
    accent: "bg-[#A9A08F]",
  },
] as const;

export default function HomeHowItWorks() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const keepStatic = reduceMotion || reduceMobileMotion;
  const animationState = keepStatic ? false : "hidden";
  const inViewState = keepStatic ? undefined : "visible";

  return (
    <section
      className="relative isolate overflow-hidden bg-[#F47A27] py-14 md:py-16 lg:py-20"
      aria-labelledby="how-it-works-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[30rem] w-[30rem] rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[16%] top-12 h-[22rem] w-[22rem] rounded-[45%] border border-[#FFD2B3]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-[38%] h-40 w-40 rounded-full bg-[#FFD2B3]/12 blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-content min-w-0 px-4 md:px-6 xl:px-8">
        <div className="grid min-w-0 items-end gap-9 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,.94fr)] lg:gap-6 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)]">
          <div className="relative z-10 min-w-0">
            <motion.header
              data-home-how-motion="header"
              initial={animationState}
              whileInView={inViewState}
              viewport={viewport}
              className="max-w-4xl"
            >
              <motion.p
                variants={premiumEyebrowReveal}
                className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white px-4 py-2 font-display text-sm font-semibold uppercase tracking-[.16em] text-[#922D05] shadow-[0_10px_28px_rgba(60,18,2,.18)]"
              >
                <Sparkles className="h-4 w-4 text-[#FFD2B3]" aria-hidden="true" />
                How It Works
              </motion.p>

              <motion.h2
                variants={premiumHeadingReveal}
                id="how-it-works-title"
                className="mt-5 max-w-4xl break-words font-display text-[clamp(2.3rem,10.2vw,2.85rem)] leading-[.98] sm:text-[clamp(2.85rem,5vw,5.35rem)] sm:leading-[.92] tracking-[-.04em]"
              >
                <span className="block text-white drop-shadow-[0_2px_1px_rgba(60,18,2,.18)]">
                  A Simple Path to
                </span>
                <span className="mt-1 block text-[#FFD2B3] drop-shadow-[0_1px_0_rgba(255,255,255,.16)]">
                  Veterinary Care at Home
                </span>
              </motion.h2>

              <motion.div
                variants={premiumCopyReveal}
                className="mt-5 max-w-2xl rounded-[1.35rem] border border-white/25 border-l-4 border-l-[#FFD2B3] bg-white/[.10] px-5 py-4 shadow-[0_16px_36px_rgba(60,18,2,.16)] backdrop-blur-[3px] md:px-6 md:py-5"
              >
                <p className="text-base font-semibold leading-7 text-white md:text-lg md:leading-8">
                  Choose the service that fits your pet&apos;s needs, request a visit or use online booking, and prepare a comfortable space at home.
                </p>
              </motion.div>
            </motion.header>

            <motion.div
              initial={animationState}
              whileInView={inViewState}
              viewport={viewport}
              variants={premiumStagger}
              className="mt-7 grid gap-4 sm:grid-cols-3 lg:mt-9"
            >
              {homeProcess.map((item, index) => {
                const Icon = stepIcons[index];
                const theme = stepThemes[index];

                return (
                  <motion.article
                    key={item.step}
                    variants={premiumStepReveal}
                    whileHover={reduceMotion ? undefined : { y: -5, scale: 1.006 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    data-home-how-motion="step"
                    className="group relative overflow-hidden rounded-[1.65rem] border border-white/70 bg-white p-5 shadow-[0_22px_50px_rgba(60,18,2,.18)] sm:min-h-[250px] md:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 ${theme.accent}`}
                    />

                    <div className="flex items-start justify-between gap-4">
                      <motion.span
                        variants={premiumIconReveal}
                        className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_8px_20px_rgba(60,18,2,.12)] ${theme.iconWrap}`}
                      >
                        <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                      </motion.span>

                      <span className="font-display text-[2.2rem] leading-none text-black">
                        {item.step}
                      </span>
                    </div>

                    <div className="mt-6 border-t border-[#A9A08F]/35 pt-5">
                      <p className={`font-display text-sm font-semibold uppercase tracking-[.12em] ${theme.step}`}>
                        Step {item.step}
                      </p>
                      <h3 className="mt-2 font-display text-[clamp(1.55rem,2vw,2rem)] font-semibold leading-[1.02] text-black">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-5 text-black md:text-sm md:leading-6">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            data-home-how-motion="image"
            initial={animationState}
            whileInView={inViewState}
            viewport={viewport}
            variants={premiumStepReveal}
            className="relative z-0 mx-auto mb-0 h-[435px] sm:-mb-14 w-full min-w-0 max-w-[41rem] sm:h-[560px] md:-mb-16 lg:-mb-20 lg:h-[740px] lg:max-w-none xl:h-[800px]"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-1/2 h-24 w-[78%] -translate-x-1/2 rounded-[50%] bg-white/10 blur-lg md:blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[8%] left-[12%] h-24 w-24 rounded-full bg-[#FFD2B3]/18 blur-lg md:blur-2xl"
            />
            <Image
              src="/images/home/how-it-works-vet-dog-premium.webp"
              alt="Veterinarian holding a dog for calm in-home veterinary care"
              fill
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 1024px) 92vw, 48vw"
              className="object-contain object-bottom drop-shadow-[0_22px_38px_rgba(60,18,2,.22)]"
              quality={88}
              priority={false}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
