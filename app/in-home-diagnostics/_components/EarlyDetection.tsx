"use client";

import Image from "next/image";
import Link from "next/link";
import { bookingConfig } from "@/config/booking";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const benefits = [
  {
    title: "More Time to Understand",
    text: "A change can be investigated before it is automatically assumed to be “just aging” or allowed to progress unnoticed.",
    image: "/images/in-home-diagnostics/early-detection/02_clock_icon.webp",
    alt: "Clock icon",
    cardClass: "bg-[#FFF8ED] border-[#F7D6B7]",
  },
  {
    title: "More Time to Respond",
    text: "When a meaningful change is identified, there may be more opportunity to discuss treatment, nutrition, medication, or monitoring.",
    image: "/images/in-home-diagnostics/early-detection/03_heart_icon.webp",
    alt: "Heart icon",
    cardClass: "bg-[#FFF4EC] border-[#F6CDBE]",
  },
  {
    title: "Better Trend Monitoring",
    text: "Repeat testing can show whether a known condition is stable, improving, or changing over time.",
    image: "/images/in-home-diagnostics/early-detection/04_trend_monitoring_icon.webp",
    alt: "Trend monitoring icon",
    cardClass: "bg-[#F3FAF5] border-[#CFE6D4]",
  },
  {
    title: "Fewer Unexpected Discoveries",
    text: "Monitoring may reduce the chance that an important change is first discovered only after a pet becomes significantly unwell.",
    image: "/images/in-home-diagnostics/early-detection/05_medical_shield_icon.webp",
    alt: "Medical shield icon",
    cardClass: "bg-[#EEF8FB] border-[#C9E5EB]",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function EarlyDetection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="early-detection-title"
      className="relative isolate overflow-hidden bg-[#F47A27] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-10"
    >
      <Image
        src="/images/in-home-diagnostics/early-detection/01_orange_background_banner.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-10 object-cover opacity-[.2] mix-blend-soft-light"
        aria-hidden="true"
      />

      <Image
        src="/images/in-home-diagnostics/early-detection/06_paw_print.webp"
        alt=""
        width={150}
        height={150} sizes="105px"
        className="pointer-events-none absolute -left-5 bottom-6 w-[70px] rotate-[-16deg] opacity-[.18] sm:left-3 sm:w-[88px] lg:left-[3%] lg:w-[105px]"
        aria-hidden="true"
      />
      <Image
        src="/images/in-home-diagnostics/early-detection/06_paw_print.webp"
        alt=""
        width={150}
        height={150} sizes="100px"
        className="pointer-events-none absolute -right-4 top-3 w-[68px] rotate-[16deg] opacity-[.18] sm:right-4 sm:w-[84px] lg:right-[4%] lg:w-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1720px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.5, ease }}
          className="mx-auto max-w-[1180px] text-center text-[#FFF9F1]"
        >
          <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.24em] text-[#FFF4E6] sm:text-[10px] lg:text-[11px]">
            Why Early Detection Matters
          </p>
          <h2
            id="early-detection-title"
            className="mx-auto mt-1.5 max-w-[1160px] font-display text-[clamp(2rem,6.2vw,3.4rem)] font-semibold leading-[.98] tracking-[-.03em] lg:text-[clamp(2.55rem,3.25vw,3.75rem)]"
          >
            The Best Time to Find a Change Is Often Before It Becomes a Crisis.
          </h2>
          <p className="mx-auto mt-3 max-w-[940px] text-[13.5px] font-medium leading-[1.5] text-[#FFF8EE]/[.92] sm:text-[13px] lg:text-[13px] lg:leading-5">
            Pets cannot tell us that a laboratory value has changed, and some conditions develop quietly before a family sees obvious symptoms. Earlier testing does not guarantee a better outcome, but it can provide information that gives the veterinary team more time to investigate, monitor, and guide the next step.
          </p>
        </motion.header>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:mt-7 lg:grid-cols-4 lg:gap-3.5 xl:gap-4">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07, ease }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`group relative min-h-[164px] overflow-hidden rounded-[1.15rem] border px-3 py-3.5 text-center shadow-[0_12px_28px_rgba(80,48,20,.12)] sm:min-h-[174px] sm:px-4 sm:py-4 lg:min-h-[194px] lg:px-[18px] ${benefit.cardClass}`}
            >
              <div className="mx-auto grid h-16 w-16 place-items-center sm:h-[70px] sm:w-[70px] lg:h-[68px] lg:w-[68px]">
                <Image
                  src={benefit.image}
                  alt={benefit.alt}
                  width={150}
                  height={150}
                  sizes="68px"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.045]"
                />
              </div>
              <h3 className="mt-2.5 font-display text-[1.02rem] font-semibold leading-[1.02] text-[#0D4E52] sm:text-[1.14rem] lg:text-[1.28rem]">
                {benefit.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[29ch] text-[12.5px] font-semibold leading-[1.38] text-[#45666A] sm:text-[12px] lg:text-[12.5px]">
                {benefit.text}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="relative mt-4 flex items-center justify-center sm:mt-6 lg:mt-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.42, delay: 0.18 }}
          >
            <Link
              href={bookingConfig.url}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/[.65] bg-[#FFF9F1] px-6 text-[11px] font-extrabold text-vet-orange shadow-[0_10px_24px_rgba(103,46,4,.14)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(103,46,4,.18)] sm:px-8 sm:text-[12px]"
            >
              Schedule an In-Home Diagnostic Visit
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
