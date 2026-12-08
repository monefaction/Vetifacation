"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const ease = [0.22, 1, 0.36, 1] as const;

export default function DiagnosticsFinalCTA() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section
      aria-labelledby="diagnostics-final-cta-title"
      className="relative overflow-hidden bg-[#F9F4E8] px-3 pb-5 pt-4 sm:px-5 sm:pb-7 sm:pt-6 lg:px-8 lg:pb-10 lg:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#8FD8DE]/30 blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-6 h-64 w-64 rounded-full bg-[#E5B94D]/[.16] blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1760px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.62, ease }}
          className="relative overflow-visible rounded-[1.8rem] border border-[#0D5E63]/10 bg-[#F47A27] shadow-[0_26px_72px_rgba(18,63,67,.16)] sm:rounded-[2rem] lg:rounded-[2.25rem]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/[.18]" />
            <div className="absolute left-[39%] top-[-7rem] h-80 w-80 rounded-[45%] border border-[#E5B94D]/20" />
            <div className="absolute -bottom-24 right-[20%] h-72 w-72 rounded-full bg-[#F68A2F]/[.45] blur-xl md:blur-3xl" />
            <Image
              src="/patterns/vetifaction/paw-solid.png"
              alt=""
              width={220}
              height={220} sizes="220px"
              className="absolute -right-12 bottom-3 w-[150px] opacity-[.045] sm:w-[180px] lg:w-[220px]"
            />
          </div>

          <div className="relative grid min-h-0 items-center gap-3 px-5 pb-0 pt-8 sm:px-7 sm:pt-9 md:px-9 lg:min-h-[560px] lg:grid-cols-[1.04fr_.96fr] lg:gap-2 lg:px-12 lg:py-10 xl:min-h-[590px] xl:px-14 2xl:min-h-[610px]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.58, delay: 0.04, ease }}
              className="relative z-20 mx-auto w-full max-w-[760px] text-center text-[#FFF9F1] lg:mx-0 lg:max-w-[760px] lg:text-left"
            >
              <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.28em] text-[#FFF1DF] sm:text-[11px] lg:text-[12px]">
                Answers Can Start at Home
              </p>

              <h2
                id="diagnostics-final-cta-title"
                className="mx-auto mt-3 max-w-[15ch] font-display text-[clamp(2.55rem,10vw,4.4rem)] font-semibold leading-[.9] tracking-[-.035em] text-[#FFF9F1] lg:mx-0 lg:max-w-[14ch] lg:text-[clamp(4rem,4.7vw,5.65rem)] xl:text-[clamp(4.35rem,4.9vw,6rem)]"
              >
                When Your Pet Needs Testing, Bring the Veterinary Visit to Them.
              </h2>

              <p className="mx-auto mt-5 max-w-[690px] text-[15px] font-medium leading-6 text-white/[.92] sm:text-[14px] sm:leading-6 lg:mx-0 lg:max-w-[720px] lg:text-[15px] lg:leading-7 xl:text-[16px]">
                Whether you are investigating a new symptom, monitoring a chronic condition, or keeping a closer eye on an aging pet, Vetifaction can help determine which diagnostic steps are appropriate.
              </p>

              <p className="mx-auto mt-4 max-w-[700px] text-[14.5px] font-extrabold leading-5 text-white sm:text-[13px] lg:mx-0 lg:text-[14px]">
                Less unnecessary travel. More familiar surroundings. Clear veterinary guidance.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href={bookingConfig.url}
                    className="focus-ring group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0D5E63]/10 bg-[#FFF9F1] px-6 py-3 text-[12px] font-extrabold text-[#F47A27] shadow-[0_14px_34px_rgba(18,63,67,.14)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#E5B94D] hover:text-[#0D5E63] sm:min-w-[300px] lg:min-h-14 lg:text-[13px]"
                  >
                    Book an In-Home Diagnostic Visit
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                  className="w-full sm:w-auto"
                >
                  <a
                    href={phoneHref}
                    aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                    className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/[.72] bg-white/10 px-6 py-3 text-[12px] font-extrabold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0D5E63] sm:min-w-[220px] lg:min-h-14 lg:text-[13px]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Vetifaction
                  </a>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 28, scale: 0.96 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, delay: 0.08, ease }}
              className="relative z-10 mx-auto mt-2 h-[300px] w-full max-w-[540px] sm:h-[360px] sm:max-w-[610px] md:h-[410px] lg:mt-0 lg:h-[520px] lg:max-w-none xl:h-[555px] 2xl:h-[580px]"
            >
              <div
                aria-hidden="true"
                className="absolute bottom-1 left-1/2 h-20 w-[78%] -translate-x-1/2 rounded-[50%] bg-[#0D5E63]/[.14] blur-lg md:blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-[-5%] h-[72%] w-[96%] rounded-t-[48%] bg-[#FFF9F1]/[.12] sm:right-[-4%] lg:right-[-8%] lg:h-[74%]"
              />

              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -5, 0] }}
                transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.5, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/in-home-diagnostics/hero/in-home-diagnostics-cta-french-bulldog-cat.webp"
                  alt="Veterinary professional with a French bulldog and cat during an in-home diagnostic visit"
                  fill
                  priority={false}
                  sizes="(max-width: 639px) 94vw, (max-width: 1023px) 82vw, 47vw"
                  className="pointer-events-none object-contain object-bottom drop-shadow-[0_24px_36px_rgba(18,63,67,.22)] sm:scale-[1.05] lg:translate-x-3 lg:scale-[1.12] xl:translate-x-6 xl:scale-[1.18]"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
