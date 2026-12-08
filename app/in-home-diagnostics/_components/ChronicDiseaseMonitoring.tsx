"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const monitoringCards = [
  {
    title: "Kidney Disease",
    text: "Blood and urine testing can help track kidney-related changes and support discussions about nutrition, hydration, medications, and follow-up.",
    image: "/images/in-home-diagnostics/chronic-monitoring/03_kidney_pair.webp",
    alt: "Kidney illustration",
  },
  {
    title: "Diabetes",
    text: "Glucose-related testing and veterinarian-directed monitoring can help evaluate diabetic control and response to the current plan.",
    image: "/images/in-home-diagnostics/chronic-monitoring/04_glucose_meter.webp",
    alt: "Glucose meter illustration",
  },
  {
    title: "Thyroid Disease",
    text: "Repeat thyroid-related testing may help assess disease status and response to treatment.",
    image: "/images/in-home-diagnostics/chronic-monitoring/05_thyroid_trachea.webp",
    alt: "Thyroid illustration",
  },
  {
    title: "Heart & Respiratory Monitoring",
    text: "Selected cardiac assessment and resting respiratory-rate tracking may help identify changes that deserve reassessment or additional care.",
    image: "/images/in-home-diagnostics/chronic-monitoring/06_anatomical_heart.webp",
    alt: "Anatomical heart illustration",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function ChronicDiseaseMonitoring() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="chronic-monitoring-title"
      className="relative overflow-hidden bg-[#F8FCFB] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-9"
    >
      <div className="relative mx-auto w-full max-w-[1720px] overflow-hidden rounded-[1.65rem] border border-[#A9DDE6]/[.55] shadow-[0_14px_34px_rgba(28,95,104,.07)]">
        <Image
          src="/images/in-home-diagnostics/chronic-monitoring/01_icy_blue_wellness_banner.webp"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none absolute inset-0 -z-10 object-cover"
          aria-hidden="true"
        />

        <Image
          src="/images/in-home-diagnostics/chronic-monitoring/02_blue_paw_print.webp"
          alt=""
          width={180}
          height={180} sizes="72px"
          className="pointer-events-none absolute left-3 top-2 w-[48px] -rotate-12 opacity-[.18] sm:w-[62px] lg:left-6 lg:w-[72px]"
          aria-hidden="true"
        />
        <Image
          src="/images/in-home-diagnostics/chronic-monitoring/02_blue_paw_print.webp"
          alt=""
          width={180}
          height={180} sizes="72px"
          className="pointer-events-none absolute right-3 top-2 w-[48px] rotate-12 opacity-[.18] sm:w-[62px] lg:right-6 lg:w-[72px]"
          aria-hidden="true"
        />

        <div className="relative px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-8">
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.5, ease }}
            className="mx-auto max-w-[1080px] text-center"
          >
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.22em] text-vet-richTeal sm:text-[10px] lg:text-[11px]">
              Chronic Disease Monitoring
            </p>
            <h2
              id="chronic-monitoring-title"
              className="mx-auto mt-1.5 max-w-[1020px] font-display text-[clamp(1.9rem,6vw,3rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal lg:text-[clamp(2.35rem,2.8vw,3.25rem)]"
            >
              The Most Useful Information Is Often the Trend.
            </h2>
            <p className="mx-auto mt-2.5 max-w-[880px] text-[13.5px] font-semibold leading-[1.5] text-vet-muted sm:text-[13px] lg:text-[13px] lg:leading-5">
              A single result is a snapshot. Chronic-care decisions often depend on how the patient and the numbers change over time.
            </p>
          </motion.header>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-3.5 xl:gap-4">
            {monitoringCards.map((item, index) => (
              <motion.article
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.46, delay: reduceMotion ? 0 : index * 0.065, ease }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group flex min-h-[174px] flex-col items-center rounded-[1.1rem] border border-[#B9E2E8]/70 bg-white/[.86] px-3 py-3.5 text-center shadow-[0_10px_22px_rgba(28,95,104,.065)] backdrop-blur-[2px] sm:min-h-[184px] sm:px-4 sm:py-4 lg:min-h-[208px]"
              >
                <motion.div
                  animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -3, 0] }}
                  transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4 + index * 0.25, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                  className="relative h-[78px] w-[78px] sm:h-[86px] sm:w-[86px] lg:h-[82px] lg:w-[82px]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="82px"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </motion.div>

                <h3 className="mt-2.5 font-display text-[1rem] font-semibold leading-[1.04] text-vet-deepTeal sm:text-[1.12rem] lg:text-[1.25rem]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[29ch] text-[12.5px] font-semibold leading-[1.36] text-vet-muted sm:text-[12px] lg:text-[12.5px]">
                  {item.text}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.45, delay: 0.18, ease }}
            className="mx-auto mt-4 max-w-[980px] rounded-full border border-[#9FD7E0]/[.55] bg-white/[.72] px-4 py-2.5 text-center text-[12.5px] font-extrabold leading-5 text-vet-deepTeal shadow-[0_8px_18px_rgba(28,95,104,.045)] sm:text-[12.5px] lg:text-[13px]"
          >
            Good chronic care asks two questions: What is the result today — and how is it different from before?
          </motion.p>
        </div>
      </div>
    </section>
  );
}
