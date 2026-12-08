"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

export default function SeniorCareHero() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 14) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="senior-care-hero-title"
      className="relative isolate overflow-hidden border-b border-[#0F4E50]/10 bg-[#FFF9EF]"
    >
      <Image
        src="/images/senior-care/hero/01_senior_care_background.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-30 object-cover object-center"
      />

      {/* Soft editorial wash keeps the copy readable while preserving the botanical background. */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(255,250,241,.98)_0%,rgba(255,250,241,.97)_43%,rgba(255,250,241,.68)_57%,rgba(255,250,241,.12)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(255,250,241,.97)_0%,rgba(255,250,241,.94)_52%,rgba(255,250,241,.46)_100%)]" />

      <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-1 px-3 pt-5 sm:px-5 sm:pt-6 md:px-7 md:pt-7 lg:min-h-[455px] lg:grid-cols-[.92fr_1.08fr] lg:items-stretch lg:px-9 lg:py-0 xl:min-h-[485px] xl:px-11 2xl:min-h-[505px]">
        {/* LEFT: compact reference-style content */}
        <div className="relative z-30 mx-auto flex w-full max-w-[650px] flex-col justify-center pb-2 text-center lg:mx-0 lg:pb-0 lg:pr-5 lg:text-left xl:pr-7">
          <motion.div {...reveal(0.02, 8)} className="flex items-center justify-center gap-2.5 lg:justify-start">
            <span className="h-px w-7 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.16em] text-[#F47A27] sm:text-[11px] lg:text-[12px]">
              Senior &amp; Geriatric Care
            </p>
          </motion.div>

          <motion.h1
            id="senior-care-hero-title"
            {...reveal(0.08, 14)}
            className="mt-2 font-display font-semibold leading-[.95] tracking-[-.035em] text-[#103F45]"
          >
            <span className="block text-[clamp(2.35rem,9vw,3.75rem)] sm:text-[clamp(3rem,7.2vw,4.35rem)] lg:text-[clamp(3.05rem,3.7vw,4.65rem)]">
              Specialized In-Home
            </span>
            <span className="block text-[clamp(2.45rem,9.2vw,3.95rem)] text-[#F47A27] sm:text-[clamp(3.1rem,7.4vw,4.55rem)] lg:text-[clamp(3.15rem,3.8vw,4.85rem)]">
              Senior Care
            </span>
          </motion.h1>

          <motion.h2
            {...reveal(0.14, 12)}
            className="mx-auto mt-2 max-w-[570px] font-display text-[18px] font-semibold leading-[1.05] tracking-[-.018em] text-[#174E56] sm:text-[23px] lg:mx-0 lg:text-[26px] xl:text-[28px]"
          >
            Comfort, Dignity &amp; Thoughtful Veterinary Support for Your Aging Pet
          </motion.h2>

          <motion.p
            {...reveal(0.2, 10)}
            className="mx-auto mt-2.5 max-w-[610px] text-[14.5px] font-semibold leading-[1.5] text-[#315F64] sm:text-[13px] lg:mx-0 lg:text-[14px] xl:text-[15px]"
          >
            As pets age, familiar routines can become harder. Vetifaction brings senior veterinary care into the home so aging dogs and cats can be evaluated where they feel most comfortable, with care shaped around their individual needs.
          </motion.p>

          <motion.div
            {...reveal(0.27, 10)}
            className="mt-3.5 flex flex-col justify-center gap-2.5 min-[430px]:flex-row min-[430px]:flex-wrap lg:justify-start"
          >
            <Link
              href={bookingConfig.url}
              className="focus-ring group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F47A27] px-6 py-2.5 text-[13px] font-extrabold text-white shadow-[0_12px_26px_rgba(244,122,39,.23)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA681A] min-[430px]:w-auto min-[430px]:min-w-[245px]"
            >
              Schedule a Senior Pet Visit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <a
              href={phoneHref}
              aria-label={`Call Vetifaction at ${contactConfig.phone}`}
              className="focus-ring inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-[#F47A27]/55 bg-white/88 px-5 py-2.5 text-[13px] font-extrabold text-[#154E54] shadow-[0_9px_20px_rgba(19,78,80,.07)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white min-[430px]:w-auto min-[430px]:min-w-[192px]"
            >
              <Image
                src="/images/senior-care/hero/05_phone_icon.webp"
                alt=""
                width={22}
                height={22} sizes="19px"
                className="h-[19px] w-[19px] object-contain"
              />
              Call Vetifaction
            </a>
          </motion.div>

          <motion.div
            {...reveal(0.34, 8)}
            className="mx-auto mt-2.5 flex max-w-[620px] items-center justify-center gap-2.5 text-left text-[10px] font-semibold leading-4 text-[#55777A] sm:text-[11px] lg:mx-0 lg:justify-start"
          >
            <Image
              src="/images/senior-care/hero/04_paw_icon.webp"
              alt=""
              width={34}
              height={34} sizes="32px"
              className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
            />
            <span>Personalized in-home veterinary care for senior dogs and cats throughout Greater Houston.</span>
          </motion.div>
        </div>

        {/* RIGHT: large pet composition, close to the supplied reference. */}
        <div className="relative z-10 mt-3 min-h-[275px] w-full sm:min-h-[350px] md:min-h-[410px] lg:mt-0 lg:min-h-0">
          {/* soft room-like glow / organic crop behind pets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[2%] bottom-0 top-[2%] rounded-tl-[42%] bg-[radial-gradient(circle_at_72%_24%,rgba(211,238,231,.8),transparent_30%),linear-gradient(135deg,rgba(255,255,255,.25),rgba(229,246,241,.60))] lg:left-[-4%] lg:right-[-10%] lg:top-0 lg:rounded-tl-[46%]"
          />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20, scale: 0.98 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-[-1%] z-20 flex justify-center lg:left-[-5%] lg:right-[-6%] lg:justify-end xl:right-[-8%]"
          >
            <motion.div
              animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -3, 0] }}
              transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.4, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
              className="w-[98%] max-w-[690px] sm:w-[91%] md:w-[84%] lg:w-[105%] lg:max-w-none xl:w-[111%]"
            >
              <Image
                src="/images/senior-care/hero/senior-care-dog-cat.webp"
                alt="Senior dog and cat representing in-home senior and geriatric veterinary care"
                width={1448}
                height={1086}
                priority
                sizes="(max-width: 639px) 94vw, (max-width: 1023px) 82vw, 58vw"
                className="h-auto w-full object-contain object-bottom drop-shadow-[0_22px_28px_rgba(35,82,72,.16)]"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-[1%] top-[2%] z-30 w-[92px] sm:right-[5%] sm:w-[120px] md:w-[140px] lg:right-[1%] lg:top-[5%] lg:w-[148px] xl:right-[3%] xl:w-[164px]"
          >
            <Image
              src="/images/senior-care/hero/06_more_good_days_together_text.webp"
              alt="More good days together"
              width={1254}
              height={1254}
              sizes="168px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
