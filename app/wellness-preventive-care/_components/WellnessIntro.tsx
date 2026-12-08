"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const ASSET = "/images/wellness-preventive-care/understanding";

const wellnessPoints = [
  { label: "Age &\nlife stage", icon: "paw-icon.webp", tone: "orange" },
  { label: "Breed-related\nconsiderations", icon: "dna-icon.webp", tone: "blue" },
  { label: "Lifestyle &\nenvironment", icon: "home-icon.webp", tone: "teal" },
  { label: "Nutrition &\nbody condition", icon: "nutrition-bowl-icon.webp", tone: "orange" },
  { label: "Vaccination\nneeds", icon: "vaccine-syringe-icon.webp", tone: "orange" },
  { label: "Parasite\nprevention", icon: "bug-icon.webp", tone: "teal" },
  { label: "Medical history\n& medications", icon: "calendar-icon.webp", tone: "orange" },
  { label: "Your current\nconcerns", icon: "heart-icon.webp", tone: "orange" },
] as const;

const toneStyles = {
  orange: "border-[#F4CFA8] bg-[#FFF6E9] shadow-[0_8px_22px_rgba(240,113,35,.10)]",
  blue: "border-[#BFE5F5] bg-[#EFFAFF] shadow-[0_8px_22px_rgba(31,158,214,.09)]",
  teal: "border-[#BCE8DF] bg-[#EEFBF8] shadow-[0_8px_22px_rgba(7,143,136,.09)]",
} as const;

export default function WellnessIntro() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0, y = 12) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="wellness-understanding-title"
      className="relative isolate overflow-hidden border-b border-[#0D5155]/8 bg-[#EDF9FB]"
    >
      <Image
        src={`${ASSET}/section-background.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-95"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(244,252,253,.20)_0%,rgba(237,249,251,.48)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1680px] px-5 py-8 sm:px-7 sm:py-10 lg:px-12 lg:py-11 xl:px-16 2xl:px-20">
        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.42fr)_minmax(330px,.58fr)] xl:gap-8">
          <div className="min-w-0">
            <motion.div {...reveal(0.01, 8)} className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
              <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.1em] text-[#F15F2A] sm:text-[11px] xl:text-[12px]">
                Prevention starts with understanding
              </p>
              <span className="hidden h-px w-8 bg-[#F47A27] sm:block" aria-hidden="true" />
            </motion.div>

            <motion.h2
              id="wellness-understanding-title"
              {...reveal(0.06, 12)}
              className="mt-2 max-w-[930px] font-display text-[clamp(2.25rem,4.25vw,4.45rem)] font-semibold leading-[.98] tracking-[-.035em] text-[#154A70]"
            >
              A Wellness Visit Looks at More
              <span className="block">Than Whether Your Pet Seems Sick.</span>
            </motion.h2>

            <motion.p
              {...reveal(0.12, 10)}
              className="mt-3 max-w-[920px] text-[14.5px] font-semibold leading-[1.48] text-[#315C69] sm:text-[13px] lg:text-[14px] xl:max-w-[1020px] xl:text-[15px]"
            >
              A wellness visit is a preventive veterinary examination designed to evaluate your pet&apos;s overall health and help identify changes that may deserve attention before they become more difficult to manage. We consider the whole pet—not simply one test or one symptom.
            </motion.p>
          </div>

          <motion.div
            {...reveal(0.09, 10)}
            className="mx-auto w-full max-w-[430px] lg:max-w-[390px] xl:max-w-[440px]"
          >
            <Image
              src={`${ASSET}/every-pet-is-different-callout.webp`}
              alt="Every pet is different. Their preventive-care plan should be too."
              width={1448}
              height={1086}
              className="h-auto w-full object-contain"
              sizes="(max-width: 1023px) 430px, 28vw"
            />
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.16, 10)}
          className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-x-4 lg:mt-4 lg:grid-cols-8 lg:gap-x-2 xl:gap-x-4"
        >
          {wellnessPoints.map((item, index) => (
            <motion.div
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.16 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
              className="group flex min-w-0 flex-col items-center text-center"
            >
              <div
                className={`flex h-[74px] w-[74px] items-center justify-center rounded-full border sm:h-[70px] sm:w-[70px] lg:h-[64px] lg:w-[64px] xl:h-[72px] xl:w-[72px] ${toneStyles[item.tone]}`}
              >
                <Image
                  src={`${ASSET}/${item.icon}`}
                  alt=""
                  width={1254}
                  height={1254} sizes="54px"
                  className="h-[54px] w-[54px] object-contain transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.035] sm:h-[51px] sm:w-[51px] lg:h-[46px] lg:w-[46px] xl:h-[52px] xl:w-[52px]"
                />
              </div>
              <p className="mt-2 whitespace-pre-line text-[13.5px] font-extrabold leading-[1.22] text-[#154A70] sm:text-[12.5px] lg:text-[12px] xl:text-[12.5px] 2xl:text-[13px]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
