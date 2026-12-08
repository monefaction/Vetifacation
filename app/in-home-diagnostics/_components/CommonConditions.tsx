"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const conditions = [
  {
    condition: "Kidney Disease",
    monitoring:
      "Kidney-related blood work, including veterinarian-selected markers, plus urinalysis",
    why:
      "Can help identify and track kidney-related changes and support adjustments to the care plan.",
  },
  {
    condition: "Diabetes",
    monitoring: "Glucose-related monitoring and fructosamine when indicated",
    why:
      "Helps the veterinarian evaluate overall diabetic control and response to treatment.",
  },
  {
    condition: "Arthritis / Chronic Pain",
    monitoring: "Mobility and comfort assessment in the home",
    why:
      "Shows how the pet stands, walks, rests, and uses the environment where daily life occurs.",
  },
  {
    condition: "Heart Disease",
    monitoring:
      "Physical assessment, resting respiratory-rate tracking, and selected cardiac monitoring when available",
    why:
      "Can help identify changes that deserve reassessment; some cardiac diagnostics still require clinic or specialty equipment.",
  },
  {
    condition: "Thyroid Disease",
    monitoring: "Veterinarian-directed thyroid blood testing",
    why:
      "Helps assess disease status and response to treatment when interpreted with the patient’s clinical signs.",
  },
  {
    condition: "Urinary / Metabolic Changes",
    monitoring: "Urinalysis and appropriate laboratory screening",
    why:
      "May reveal changes that are not obvious from behavior alone and help guide additional testing when needed.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function CommonConditions() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="common-conditions-title"
      className="relative overflow-hidden bg-[#FFF9F0] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-9"
    >
      <div className="relative mx-auto w-full max-w-[1720px] overflow-hidden rounded-[1.75rem] border border-[#E6D9C7]/70 bg-[linear-gradient(110deg,#FFF9F0_0%,#FFFDFC_44%,#FFF6E9_100%)] shadow-[0_16px_38px_rgba(57,91,84,.07)]">
        <Image
          src="/images/in-home-diagnostics/common-conditions/green-leaf-cluster.webp"
          alt=""
          width={420}
          height={420} sizes="260px"
          className="pointer-events-none absolute -bottom-14 -right-14 w-[150px] opacity-75 sm:w-[210px] lg:-bottom-20 lg:-right-12 lg:w-[260px]"
          aria-hidden="true"
        />

        <div className="relative px-3 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-8 xl:px-9">
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.5, ease }}
            className="mx-auto max-w-[1040px] text-center"
          >
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.24em] text-vet-richTeal sm:text-[10px] lg:text-[11px]">
              Common Conditions
            </p>
            <h2
              id="common-conditions-title"
              className="mx-auto mt-1.5 font-display text-[clamp(1.9rem,6vw,3rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal lg:text-[clamp(2.35rem,2.75vw,3.25rem)]"
            >
              What At-Home Monitoring Can Look Like
            </h2>
          </motion.header>

          {/* Desktop / wide tablet table */}
          <div className="mx-auto mt-5 hidden w-full max-w-[1380px] lg:block">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.05, ease }}
              className="overflow-hidden rounded-[1.25rem] border border-[#BFDDE1] bg-white/[.94] shadow-[0_12px_28px_rgba(26,92,101,.08)]"
            >
              <div className="grid grid-cols-[.8fr_1.1fr_1.55fr] bg-[#DDF4F8] px-4 py-3 text-[11px] font-extrabold text-vet-deepTeal xl:text-[12px]">
                <div>Condition</div>
                <div>At-Home Monitoring</div>
                <div>Why It Can Matter</div>
              </div>

              <div className="divide-y divide-[#DCE9E8]">
                {conditions.map((item, index) => (
                  <motion.div
                    key={item.condition}
                    initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.38, delay: reduceMotion ? 0 : 0.08 + index * 0.045, ease }}
                    className="grid grid-cols-[.8fr_1.1fr_1.55fr] items-center px-4 py-3 text-[10.5px] font-semibold leading-[1.38] text-vet-muted xl:text-[11.5px]"
                  >
                    <div className="pr-3 font-extrabold text-vet-deepTeal">{item.condition}</div>
                    <div className="pr-4">{item.monitoring}</div>
                    <div>{item.why}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Mobile / tablet cards */}
          <div className="mt-4 lg:hidden">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {conditions.map((item, index) => (
                <motion.article
                  key={item.condition}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.42, delay: reduceMotion ? 0 : index * 0.05, ease }}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  className="rounded-[1.05rem] border border-[#BFDDE1] bg-white/[.92] p-3.5 shadow-[0_9px_20px_rgba(26,92,101,.06)] sm:p-4"
                >
                  <h3 className="font-display text-[1.04rem] font-semibold leading-[1.05] text-vet-deepTeal sm:text-[1.12rem]">
                    {item.condition}
                  </h3>
                  <div className="mt-3 rounded-[.85rem] bg-[#E8F7F8] px-3 py-2.5">
                    <p className="text-[8px] font-extrabold uppercase tracking-[.12em] text-vet-richTeal">At-Home Monitoring</p>
                    <p className="mt-1 text-[12.5px] font-semibold leading-[1.4] text-vet-muted sm:text-[12px]">{item.monitoring}</p>
                  </div>
                  <div className="mt-2.5 px-1">
                    <p className="text-[8px] font-extrabold uppercase tracking-[.12em] text-[#E56C2D]">Why It Can Matter</p>
                    <p className="mt-1 text-[12.5px] font-semibold leading-[1.4] text-vet-muted sm:text-[12px]">{item.why}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.75 }}
            transition={{ duration: 0.45, delay: 0.15, ease }}
            className="mx-auto mt-4 max-w-[1120px] rounded-full border border-[#D9E6DE] bg-white/[.72] px-4 py-2.5 text-center text-[12.5px] font-bold leading-5 text-vet-muted sm:text-[12px] lg:text-[12.5px]"
          >
            Preferred medical wording: can help identify • supports monitoring • may reveal changes • helps guide decisions • when appropriate.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
