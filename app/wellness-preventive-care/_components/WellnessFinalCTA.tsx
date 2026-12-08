"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const ASSET_BASE = "/images/wellness-preventive-care";
const ease = [0.22, 1, 0.36, 1] as const;

export default function WellnessFinalCTA() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 16) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.24 },
    transition: reduceMotion ? undefined : { duration: 0.55, delay, ease },
  });

  return (
    <section
      id="wellness-final-cta"
      aria-labelledby="wellness-final-cta-title"
      className="relative overflow-hidden bg-[#F9F4E8] px-3 pb-9 pt-5 sm:px-5 sm:pb-11 sm:pt-7 lg:px-8 lg:pb-14 lg:pt-8"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#8FD8DE]/24 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#E5B94D]/20 blur-xl md:blur-3xl" />

      <motion.div
        {...reveal(0.02, 18)}
        className="relative mx-auto w-full max-w-[1520px] overflow-hidden rounded-[2rem] border border-[#D85E1B]/15 bg-[#F47A27] shadow-[0_28px_75px_rgba(34,78,73,.16)] sm:rounded-[2.35rem] lg:rounded-[3rem]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="absolute -left-24 -top-32 h-[320px] w-[320px] rounded-full border border-white/28" />
          <div className="absolute left-[39%] -top-[165px] hidden h-[390px] w-[390px] rounded-[44%] border border-white/24 md:block" />
          <div className="absolute -bottom-28 right-[18%] h-72 w-72 rounded-full bg-[#F69B3A]/35 blur-lg md:blur-2xl" />
          <div className="absolute right-[3%] top-[12%] h-20 w-20 rounded-full bg-[#E5B94D]/16 blur-xl" />
          <Image
            src={`${ASSET_BASE}/hero/paw.webp`}
            alt=""
            width={220}
            height={220} sizes="220px"
            className="absolute -right-8 bottom-3 w-[150px] opacity-[0.07] sm:w-[185px] lg:w-[220px]"
          />
        </div>

        <div className="relative grid min-h-[610px] items-end gap-3 px-5 pb-0 pt-8 sm:min-h-[650px] sm:px-8 sm:pt-10 md:min-h-[460px] md:grid-cols-[1.06fr_.94fr] md:items-center md:px-10 md:py-9 lg:min-h-[520px] lg:px-14 lg:py-10 xl:min-h-[550px] xl:px-16">
          <motion.div
            {...reveal(0.06, 14)}
            className="relative z-20 mx-auto w-full max-w-[760px] text-center text-[#FFF9F1] md:mx-0 md:max-w-[720px] md:pr-3 md:text-left lg:pr-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 font-subheading text-[0.62rem] font-extrabold uppercase tracking-[0.17em] text-white backdrop-blur-sm sm:text-[0.68rem]">
              <Heart className="h-3.5 w-3.5 text-[#FFE3A1]" aria-hidden="true" />
              Preventive Care That Comes Home
            </div>

            <h2
              id="wellness-final-cta-title"
              className="mx-auto mt-5 max-w-[13ch] font-display text-[clamp(2.45rem,8vw,4.2rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[#FFF9F1] md:mx-0 md:max-w-[12.5ch] md:text-[clamp(3rem,4.2vw,4.9rem)]"
            >
              Good Health Is Easier to Protect When You Know What Normal Looks Like.
            </h2>

            <p className="mx-auto mt-5 max-w-[650px] text-[16px] font-semibold leading-6 text-white/95 sm:text-[0.96rem] sm:leading-7 md:mx-0 md:max-w-[640px]">
              Whether your pet is just beginning life, thriving as an adult, or entering their senior years, regular wellness care can help you understand what is changing and what deserves attention.
            </p>
            <p className="mx-auto mt-2.5 max-w-[650px] text-[15.5px] font-medium leading-6 text-white/88 sm:text-[0.92rem] md:mx-0 md:max-w-[620px]">
              Vetifaction brings that care directly to the place your pet knows best.
            </p>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
              <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
                <Link
                  href={bookingConfig.url}
                  className="focus-ring group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#FFF9F1] px-5 py-3 text-sm font-extrabold text-[#F05E1D] shadow-[0_12px_30px_rgba(45,64,48,.14)] transition hover:bg-[#FFE2A3] hover:text-[#0D5E63] sm:min-w-[235px] sm:w-auto"
                >
                  <Image
                    src={`${ASSET_BASE}/hero/calendar.webp`}
                    alt=""
                    width={26}
                    height={26} sizes="20px"
                    className="h-5 w-5 object-contain"
                  />
                  <span>Book a Wellness Visit</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
                <a
                  href={phoneHref}
                  aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                  className="focus-ring inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full border border-white/75 bg-white/10 px-5 py-3 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#0D5E63] sm:min-w-[190px] sm:w-auto"
                >
                  <Image
                    src={`${ASSET_BASE}/hero/phone.webp`}
                    alt=""
                    width={26}
                    height={26} sizes="20px"
                    className="h-5 w-5 object-contain"
                  />
                  <span>Call Vetifaction</span>
                </a>
              </motion.div>
            </div>

            <div className="mx-auto mt-5 flex max-w-[660px] items-start justify-center gap-2.5 text-[0.7rem] font-bold leading-5 text-white/95 sm:text-[0.78rem] md:mx-0 md:justify-start">
              <Image
                src={`${ASSET_BASE}/hero/paw.webp`}
                alt=""
                width={25}
                height={25} sizes="22px"
                className="mt-px h-[22px] w-[22px] shrink-0 object-contain"
              />
              <span>Preventive care. Personalized guidance. Veterinary care at home.</span>
            </div>

            <p className="mt-3 font-display text-[1.05rem] font-semibold tracking-[0.01em] text-[#FFF9F1] sm:text-[1.18rem]">
              Care. Comfort. Compassion. Unleashed.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20, scale: 0.98 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={reduceMotion ? undefined : { duration: 0.68, delay: 0.08, ease }}
            className="relative z-10 mx-auto mt-4 h-[300px] w-full max-w-[620px] sm:h-[350px] md:mt-0 md:h-[410px] md:max-w-none lg:h-[500px] xl:h-[535px]"
          >
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[72%] w-[98%] -translate-x-1/2 rounded-t-[48%] bg-[#FFF9F1]/94 md:left-[54%] md:w-[106%] lg:h-[76%]" />
            <div aria-hidden="true" className="absolute bottom-2 left-1/2 h-16 w-[74%] -translate-x-1/2 rounded-[50%] bg-[#0D5E63]/16 blur-lg md:blur-2xl md:left-[55%] lg:h-20" />

            <motion.div
              animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
              transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.4, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={`${ASSET_BASE}/final-cta/wellness-final-cta-vet-dog-cat.webp`}
                alt="Veterinarian seated with a dog and cat during preventive wellness care"
                fill
                priority={false}
                sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 44vw"
                className="pointer-events-none object-contain object-bottom drop-shadow-[0_22px_36px_rgba(34,78,73,.20)] md:translate-x-[3%] md:scale-[1.02] lg:translate-x-[6%] lg:scale-[1.05]"
              />
            </motion.div>

            <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0D5E63]/10 bg-white/95 px-4 py-2.5 text-center shadow-[0_12px_28px_rgba(34,78,73,.13)] backdrop-blur md:left-[52%]">
              <p className="font-display text-[0.92rem] font-semibold leading-none text-[#0D5E63] sm:text-base">
                Wellness starts at home
              </p>
              <p className="mt-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-[#F47A27]">
                Vetifaction
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
