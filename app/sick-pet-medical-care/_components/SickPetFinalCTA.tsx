"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Mail, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const ease = [0.22, 1, 0.36, 1] as const;

export default function SickPetFinalCTA() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 14) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.24 },
    transition: { duration: 0.52, delay, ease },
  });

  return (
    <section
      aria-labelledby="sick-pet-final-cta-title"
      className="relative overflow-hidden bg-[#F9F4E8] px-3 py-7 sm:px-5 sm:py-9 lg:px-8 lg:py-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#8FD8DE]/25 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-5 h-64 w-64 rounded-full bg-[#E5B94D]/20 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1760px]">
        <motion.div
          {...reveal(0.02, 18)}
          className="relative overflow-hidden rounded-[1.9rem] border border-[#0D5E63]/10 bg-[#F47A27] shadow-[0_24px_64px_rgba(18,63,67,.15)] sm:rounded-[2.15rem]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/20" />
            <div className="absolute left-[37%] -top-24 h-72 w-72 rounded-[46%] border border-[#E5B94D]/22" />
            <div className="absolute -bottom-24 right-[18%] h-64 w-64 rounded-full bg-[#F68A2F]/40 blur-xl md:blur-3xl" />
            <Image
              src="/patterns/vetifaction/paw-solid.png"
              alt=""
              width={220}
              height={220} sizes="205px"
              className="absolute -right-10 bottom-1 w-[145px] opacity-[.05] sm:w-[175px] lg:w-[205px]"
            />
          </div>

          <div className="relative grid items-center gap-2 px-5 py-8 sm:px-8 sm:py-9 lg:grid-cols-[1.06fr_.94fr] lg:gap-2 lg:px-11 lg:py-8 xl:px-14 xl:py-9">
            <motion.div
              {...reveal(0.05, 16)}
              className="relative z-20 mx-auto w-full max-w-[760px] text-center text-[#FFF9F1] lg:mx-0 lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-3.5 py-2 font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-white backdrop-blur-sm sm:text-[11px]">
                <Heart className="h-3.5 w-3.5 text-[#E5B94D]" aria-hidden="true" />
                When Something Feels Different
              </div>

              <h2
                id="sick-pet-final-cta-title"
                className="mx-auto mt-4 max-w-[14ch] font-display text-[clamp(2.25rem,8.4vw,3.8rem)] font-semibold leading-[.94] tracking-[-.03em] text-[#FFF9F1] lg:mx-0 lg:max-w-[13ch] lg:text-[clamp(3.2rem,3.7vw,4.7rem)]"
              >
                You Don&apos;t Need the Diagnosis Before You Ask for Help.
              </h2>

              <p className="mx-auto mt-4 max-w-[660px] text-[15px] font-medium leading-6 text-white/[.92] sm:text-[14px] lg:mx-0 lg:max-w-[700px] lg:text-[15px] lg:leading-7">
                You know your pet&apos;s routines. When something changes, Vetifaction can help you understand what deserves attention and what the next step may be — without an unnecessary clinic trip when in-home care is appropriate.
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
                <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
                  <Link
                    href={bookingConfig.url}
                    className="focus-ring group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FFF9F1] px-5 py-3 text-[12px] font-extrabold text-[#F47A27] shadow-[0_12px_28px_rgba(18,63,67,.13)] transition hover:-translate-y-0.5 hover:bg-[#E5B94D] hover:text-[#0D5E63] lg:w-auto lg:min-w-[245px]"
                  >
                    Schedule a Sick Pet Visit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </motion.div>

                <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
                  <a
                    href={phoneHref}
                    aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                    className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/70 bg-white/10 px-5 py-3 text-[12px] font-extrabold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-[#0D5E63] lg:w-auto lg:min-w-[190px]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Vetifaction
                  </a>
                </motion.div>

                <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} className="sm:col-span-2 lg:col-auto">
                  <Link
                    href="/contact"
                    className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-[#0D5E63]/18 px-5 py-2.5 text-[11px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#0D5E63]/28 lg:w-auto lg:min-w-[185px]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Contact Vetifaction
                  </Link>
                </motion.div>
              </div>

              <div className="mt-5 space-y-0.5">
                <p className="text-[13.5px] font-extrabold leading-5 text-white/95 sm:text-[13px] lg:text-[13px]">
                  Thoughtful assessment. Clear guidance. Veterinary care at home.
                </p>
                <p className="font-display text-[1.05rem] font-semibold tracking-[.01em] text-[#FFF9F1] sm:text-[1.15rem] lg:text-[1.22rem]">
                  Care. Comfort. Compassion. Unleashed.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.66, delay: 0.08, ease }}
              className="relative z-10 mx-auto mt-2 h-[230px] w-full max-w-[470px] sm:h-[285px] sm:max-w-[560px] md:h-[330px] lg:mt-0 lg:h-[390px] lg:max-w-none xl:h-[420px]"
            >
              <div aria-hidden="true" className="absolute bottom-4 left-1/2 h-14 w-[72%] -translate-x-1/2 rounded-[50%] bg-[#0D5E63]/18 blur-lg md:blur-2xl" />
              <div aria-hidden="true" className="absolute bottom-0 right-[-2%] h-[76%] w-[92%] rounded-t-[48%] bg-[#FFF9F1]/90" />

              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
                transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/contact/vet-dog.webp"
                  alt="Veterinarian with a relaxed dog during an in-home veterinary visit"
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 78vw, 44vw"
                  className="pointer-events-none object-contain object-bottom drop-shadow-[0_20px_32px_rgba(18,63,67,.22)] lg:scale-[1.02] xl:scale-[1.04]"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
