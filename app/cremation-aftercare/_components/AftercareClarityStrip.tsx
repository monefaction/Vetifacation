"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function AftercareClarityStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Aftercare clarity statement"
      className="relative overflow-hidden bg-[#F47A27] px-3 py-3 sm:px-4 sm:py-4 md:px-5 md:py-5 lg:px-8 lg:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[.12]"
      >
        <div className="absolute -left-16 -top-20 h-48 w-48 rounded-full border border-white/50" />
        <div className="absolute -bottom-24 right-[15%] h-56 w-56 rounded-full border border-white/35" />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto min-h-[108px] w-full max-w-[1500px] overflow-hidden rounded-[1.25rem] border border-white/45 bg-[#F4FBF8] shadow-[0_14px_32px_rgba(124,58,12,.12)] sm:min-h-[118px] sm:rounded-[1.4rem] md:min-h-[132px] md:rounded-[1.6rem] lg:min-h-[165px] lg:rounded-[1.8rem] lg:shadow-[0_18px_44px_rgba(124,58,12,.14)]"
      >
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="pointer-events-none absolute -left-3 -top-3 w-[78px] sm:-left-1 sm:-top-3 sm:w-[92px] md:left-0 md:top-[-14px] md:w-[118px] lg:top-[-18px] lg:w-[175px]"
        >
          <Image
            src="/images/cremation-aftercare/clarity-strip/left-leaves.webp"
            alt=""
            width={1248}
            height={1248}
            sizes="175px"
            className="h-auto w-full object-contain"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="pointer-events-none absolute -right-3 -top-3 w-[78px] sm:-right-1 sm:-top-3 sm:w-[92px] md:right-0 md:top-[-14px] md:w-[118px] lg:top-[-16px] lg:w-[175px]"
        >
          <Image
            src="/images/cremation-aftercare/clarity-strip/right-leaves.webp"
            alt=""
            width={1248}
            height={1248}
            sizes="175px"
            className="h-auto w-full object-contain"
          />
        </motion.div>

        <Image
          src="/images/cremation-aftercare/clarity-strip/paw-watermark.webp"
          alt=""
          width={1248}
          height={1248} sizes="96px"
          aria-hidden="true"
          className="pointer-events-none absolute right-[11%] top-1/2 hidden h-20 w-20 -translate-y-1/2 object-contain opacity-40 lg:block lg:h-24 lg:w-24"
        />

        <div className="relative z-10 flex min-h-[108px] items-center justify-center gap-2 px-9 py-3 sm:min-h-[118px] sm:gap-3 sm:px-12 sm:py-4 md:min-h-[132px] md:gap-4 md:px-16 md:py-5 lg:min-h-[165px] lg:gap-8 lg:px-28 lg:py-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8, rotate: -6 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -2 }}
            className="relative h-9 w-9 shrink-0 sm:h-11 sm:w-11 md:h-14 md:w-14 lg:h-20 lg:w-20"
          >
            <Image
              src="/images/cremation-aftercare/clarity-strip/teal-paw.webp"
              alt=""
              fill
              sizes="80px"
              className="object-contain"
            />
          </motion.div>

          <div aria-hidden="true" className="h-9 w-px shrink-0 bg-vet-deepTeal/25 sm:h-11 md:h-14 lg:h-16" />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.62, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[980px]"
          >
            <Image
              src="/images/cremation-aftercare/clarity-strip/quote-text.webp"
              alt="The goal is not to make grief clinical. It is to make the next steps clearer."
              width={1958}
              height={672}
              sizes="(max-width: 639px) 72vw, (max-width: 1023px) 76vw, 980px"
              className="mx-auto h-auto w-full object-contain object-center lg:object-left"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
