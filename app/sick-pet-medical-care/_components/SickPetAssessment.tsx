"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const ASSET = "/images/sick-pet-medical-care/assessment-v2";

const checklist = [
  "What changed?",
  "When did it start?",
  "What is different from normal?",
  "Is it improving, staying the same, or getting worse?",
] as const;

export default function SickPetAssessment() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="sick-pet-assessment-title"
      className="relative isolate overflow-hidden border-b border-[#0E5960]/10 bg-[#FFFCF6] px-4 py-8 sm:px-6 sm:py-9 lg:px-8 lg:py-9 xl:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(244,122,39,.065),transparent_29%),radial-gradient(circle_at_88%_88%,rgba(75,188,171,.075),transparent_26%)]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-12 hidden h-44 w-44 opacity-60 lg:block">
        <Image
          src="/images/sick-pet-medical-care/hero/leaf.webp"
          alt=""
          fill
          sizes="176px"
          className="object-contain -rotate-12"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 hidden h-44 w-44 scale-x-[-1] opacity-60 lg:block">
        <Image
          src="/images/sick-pet-medical-care/hero/leaf.webp"
          alt=""
          fill
          sizes="176px"
          className="object-contain rotate-6"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1480px]">
        <div className="grid items-center gap-6 md:gap-7 xl:grid-cols-[.92fr_1.08fr] xl:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[680px] text-center xl:mx-0 xl:text-left"
          >
            <div className="flex items-center justify-center gap-2.5 text-[#F15F2A] xl:justify-start">
              <span className="h-px w-9 bg-current" aria-hidden="true" />
              <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.115em] sm:text-[11px]">
                Start With What You Notice
              </p>
            </div>

            <h2
              id="sick-pet-assessment-title"
              className="mt-2 font-display text-[clamp(2rem,7vw,3.15rem)] font-semibold leading-[.98] tracking-[-.026em] text-[#123F59] sm:text-[clamp(2.35rem,5vw,3.5rem)] lg:text-[clamp(2.5rem,3vw,3.65rem)]"
            >
              One Symptom Can Have More Than One Explanation.
            </h2>

            <div className="mx-auto mt-4 max-w-[610px] space-y-3 text-[12px] font-medium leading-[1.5] text-[#456B79] sm:text-[13px] xl:mx-0 xl:text-[14px]">
              <p>
                Vomiting does not always mean the same thing. Neither does tiredness, coughing, refusing food,
                drinking more water, or slowing down.
              </p>
              <p className="font-semibold text-[#315E6D]">
                That is why the first step is not trying to diagnose the problem yourself.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.48, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[700px]"
          >
            <div className="overflow-hidden rounded-[20px] border border-[#E8DDCD] bg-[#FFFDF9] shadow-[0_12px_30px_rgba(35,73,75,.07)]">
              {checklist.map((item, index) => (
                <motion.div
                  key={item}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.34, delay: reduceMotion ? 0 : 0.06 + index * 0.04 }}
                  className={`flex min-h-[58px] items-center gap-3 px-4 py-2.5 sm:min-h-[64px] sm:px-5 ${
                    index < checklist.length - 1 ? "border-b border-[#E8DDCD]/80" : ""
                  }`}
                >
                  <Image
                    src={`${ASSET}/check.webp`}
                    alt=""
                    width={42}
                    height={42} sizes="36px"
                    className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
                  />
                  <p className="font-display text-center text-[17px] font-semibold leading-[1.05] tracking-[-.012em] text-[#123F59] sm:text-[20px] lg:text-[21px]">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mx-auto mt-3 max-w-[675px] px-1 text-center text-[13.5px] font-medium leading-[1.42] text-[#426B78] sm:text-[12.5px] xl:text-left xl:text-[13px]">
              The veterinarian can then combine what you have noticed with the examination and decide whether
              treatment, monitoring, diagnostics, or a different level of care is appropriate.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.46, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 flex max-w-[1130px] flex-col items-center justify-center gap-2 rounded-[18px] min-[520px]:flex-row min-[520px]:gap-3 border border-[#CBEDE2] bg-[#E6FAF4] px-4 py-3 shadow-[0_8px_22px_rgba(22,108,101,.055)] sm:mt-7 sm:gap-4 sm:px-6 sm:py-3.5"
        >
          <Image
            src={`${ASSET}/paw.webp`}
            alt=""
            width={56}
            height={56} sizes="44px"
            className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
          />
          <p className="font-display text-[18px] font-semibold leading-[1.08] tracking-[-.014em] text-[#123F59] sm:text-[20px] md:text-[22px] xl:text-[24px]">
            <span className="block sm:inline">Your job is to notice the change.</span>{" "}
            <span className="block sm:inline">Our job is to help make sense of it.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
