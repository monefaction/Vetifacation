"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const atHomeItems = [
  "Routine or comprehensive blood work",
  "Urinalysis and fecal testing",
  "Selected skin and ear samples",
  "Chronic-disease monitoring",
  "Selected fine-needle aspirates, vital assessment, and other veterinarian-directed testing",
];

const hospitalItems = [
  "Advanced imaging",
  "Procedures requiring anesthesia or significant sedation",
  "Emergency stabilization",
  "Intensive monitoring",
  "Surgery and some complex diagnostic procedures",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomeVsHospital() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="home-vs-hospital-title"
      className="relative isolate overflow-hidden border-b border-vet-deepTeal/10 bg-[#EEF6EF] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-11"
    >
      <Image
        src="/images/in-home-diagnostics/home-vs-hospital/01_home_vs_hospital_background.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover object-center opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(244,251,246,.92)_0%,rgba(247,252,249,.86)_42%,rgba(241,249,243,.83)_100%)]" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.55, ease }}
        className="relative mx-auto max-w-[1180px] text-center"
      >
        <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.24em] text-[#16657A] sm:text-[10px] lg:text-[11px]">
          Home vs. Hospital
        </p>
        <h2
          id="home-vs-hospital-title"
          className="mx-auto mt-1.5 max-w-[980px] font-display text-[clamp(1.95rem,6vw,3.15rem)] font-semibold leading-[.98] tracking-[-.03em] text-vet-deepTeal lg:text-[clamp(2.45rem,3vw,3.55rem)]"
        >
          The Right Test Matters. So Does the Right Setting.
        </h2>
        <p className="mx-auto mt-3 max-w-[1040px] text-[13.5px] font-medium leading-[1.5] text-vet-body sm:text-[13px] lg:text-[13px] lg:leading-5">
          Mobile diagnostics can cover many routine and follow-up needs. But some conditions require advanced equipment, anesthesia, continuous monitoring, emergency resources, or hospital infrastructure.
        </p>
      </motion.div>

      <div className="relative mx-auto mt-4 grid w-full max-w-[1760px] gap-5 lg:mt-7 lg:grid-cols-[.72fr_1.65fr] lg:items-end lg:gap-6 xl:grid-cols-[.78fr_1.7fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.62, ease }}
          className="relative mx-auto h-[270px] w-full max-w-[470px] overflow-visible sm:h-[310px] lg:mx-0 lg:h-[360px] lg:max-w-[520px]"
        >
          <motion.div
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.4, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-0 z-20 w-[31%] sm:w-[29%] lg:w-[31%]"
          >
            <Image
              src="/images/in-home-diagnostics/home-vs-hospital/07_comfort_leads_to_better_care_text.webp"
              alt="Comfort leads to better care"
              width={1086}
              height={1448}
              sizes="180px"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <div className="absolute bottom-0 left-[3%] z-20 w-[76%] sm:left-[4%] sm:w-[73%] lg:left-[2%] lg:w-[78%]">
            <Image
              src="/images/in-home-diagnostics/home-vs-hospital/02_golden_retriever_dog.webp"
              alt="Relaxed golden retriever at home"
              width={1254}
              height={1254}
              sizes="(max-width: 1023px) 340px, 480px"
              className="h-auto w-full object-contain object-bottom"
            />
          </div>

          <motion.div
            animate={reduceMotion || reduceMobileMotion ? undefined : { rotate: [0, 1.5, 0], y: [0, -3, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
            className="absolute bottom-[3%] right-[1%] z-10 w-[34%] sm:w-[31%] lg:right-[-4%] lg:w-[39%]"
          >
            <Image
              src="/images/in-home-diagnostics/home-vs-hospital/03_leaf_cluster.webp"
              alt=""
              width={1254}
              height={1254}
              sizes="220px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </motion.div>

        <div className="grid gap-3.5 md:grid-cols-2 lg:gap-4">
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.52, delay: 0.05, ease }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="relative overflow-hidden rounded-[1.35rem] border border-[#BCDCCB] bg-[#F8FCF9]/95 shadow-[0_14px_34px_rgba(28,88,74,.08)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-14 h-40 w-40 rounded-full bg-[#DDF4E5]/70 blur-lg md:blur-2xl" />
            <div className="relative px-4 pb-5 pt-4 sm:px-5 sm:pb-6 lg:px-6 lg:pt-5">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12">
                  <Image
                    src="/images/in-home-diagnostics/home-vs-hospital/04_green_check_icon.webp"
                    alt="Green check icon"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <h3 className="font-display text-[1.35rem] font-semibold leading-[1.05] text-[#17634F] sm:text-[1.5rem] lg:text-[1.65rem]">
                  Often Appropriate at Home
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {atHomeItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.55 }}
                    transition={{ duration: 0.38, delay: reduceMotion ? 0 : 0.11 + index * 0.045 }}
                    className="flex items-start gap-2.5 text-[13.5px] font-semibold leading-[1.42] text-[#315F62] sm:text-[13px] lg:text-[13px]"
                  >
                    <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#168665] text-[11px] font-black text-white">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.52, delay: 0.11, ease }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="relative overflow-hidden rounded-[1.35rem] border border-[#F2D1B4] bg-[#FFF8EF]/[.96] shadow-[0_14px_34px_rgba(142,79,31,.08)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-14 h-40 w-40 rounded-full bg-[#FFE2CA]/75 blur-lg md:blur-2xl" />
            <div className="relative px-4 pb-5 pt-4 sm:px-5 sm:pb-6 lg:px-6 lg:pt-5">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12">
                  <Image
                    src="/images/in-home-diagnostics/home-vs-hospital/05_orange_warning_icon.webp"
                    alt="Orange caution icon"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <h3 className="font-display text-[1.35rem] font-semibold leading-[1.05] text-[#A24A23] sm:text-[1.5rem] lg:text-[1.65rem]">
                  May Require a Clinic or Hospital
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {hospitalItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, x: 8 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.55 }}
                    transition={{ duration: 0.38, delay: reduceMotion ? 0 : 0.17 + index * 0.045 }}
                    className="flex items-start gap-2.5 text-[13.5px] font-semibold leading-[1.42] text-[#5D5C55] sm:text-[13px] lg:text-[13px]"
                  >
                    <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vet-orange text-[11px] font-black text-white">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: 0.2, ease }}
            className="relative overflow-hidden rounded-[1.1rem] border border-vet-deepTeal/10 bg-white/75 px-4 py-3.5 text-center md:col-span-2 sm:px-5"
          >
            <div className="pointer-events-none absolute right-3 top-1/2 h-14 w-14 -translate-y-1/2 opacity-[.10] sm:right-6 sm:h-16 sm:w-16">
              <Image
                src="/images/in-home-diagnostics/home-vs-hospital/06_paw_icon.webp"
                alt=""
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <p className="relative mx-auto max-w-[980px] text-[12.5px] font-bold leading-[1.5] text-vet-deepTeal sm:text-[12.5px] lg:text-[13px]">
              The goal is not to keep every case at home. The goal is to use home when home is the appropriate place to provide the needed care.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
