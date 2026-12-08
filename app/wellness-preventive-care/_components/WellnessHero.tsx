"use client";

import { bookingConfig } from "@/config/booking";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";

const ASSET = "/images/wellness-preventive-care/hero";

export default function WellnessHero() {
  const reduceMotion = useReducedMotion();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 12) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="wellness-hero-title"
      className="relative isolate overflow-hidden border-b border-[#0D5155]/10 bg-[#FFF9EE]"
    >
      {/* DESKTOP */}
      <div className="relative mx-auto hidden h-[520px] w-full max-w-[1920px] overflow-hidden lg:block xl:h-[545px] 2xl:h-[565px]">
        <ViewportImage
          media="(min-width: 1024px)"
          src={`${ASSET}/hero-background.webp`}
          alt="Veterinarian with a family, dog, and cat during an in-home wellness visit"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />

        {/* Soft readability veil only over the copy zone. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-[56%] bg-[linear-gradient(90deg,rgba(255,252,245,.94)_0%,rgba(255,252,245,.84)_58%,rgba(255,252,245,.18)_88%,rgba(255,252,245,0)_100%)]"
        />

        <div className="relative z-10 flex h-full items-center px-[clamp(3rem,5vw,6.5rem)]">
          <div className="w-[47%] max-w-[690px] pb-1">
            <motion.div {...reveal(0.02, 8)} className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#F47A27]" aria-hidden="true" />
              <p className="font-subheading text-[12px] font-extrabold uppercase tracking-[.11em] text-[#F15F2A] xl:text-[13px]">
                Wellness &amp; Preventive Care
              </p>
              <span className="h-px w-9 bg-[#F47A27]" aria-hidden="true" />
            </motion.div>

            <motion.h1
              id="wellness-hero-title"
              {...reveal(0.08, 14)}
              className="mt-3 max-w-[650px] font-display text-[clamp(3rem,4vw,4.7rem)] font-semibold leading-[.94] tracking-[-.035em] text-[#154A70]"
            >
              <span className="block">Veterinary Wellness</span>
              <span className="block text-[#F05A28]">Care at Home</span>
            </motion.h1>

            <motion.p
              {...reveal(0.13, 10)}
              className="mt-3 max-w-[620px] text-[17px] font-extrabold leading-[1.25] text-[#0D6874] xl:text-[18px]"
            >
              Preventive care, personalized for your pet—and delivered where they feel most comfortable.
            </motion.p>

            <motion.div
              {...reveal(0.18, 10)}
              className="mt-3 max-w-[615px] space-y-2.5 text-[13px] font-semibold leading-[1.42] text-[#315C69] xl:text-[14px]"
            >
              <p>Your pet&apos;s health is about more than treating illness.</p>
              <p>
                Regular wellness care gives us an opportunity to understand what is normal for your pet, notice meaningful changes earlier, and build a preventive-care plan around their age, lifestyle, health history, and individual needs.
              </p>
              <p>
                Vetifaction brings personalized veterinary wellness care directly to your home—so your dog or cat can be examined in familiar surroundings without an unnecessary trip to a busy clinic.
              </p>
            </motion.div>

            <motion.div {...reveal(0.24, 10)} className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href={bookingConfig.url}
                className="focus-ring group inline-flex min-h-[50px] min-w-[224px] items-center justify-center gap-2.5 rounded-full bg-[#F47A27] px-5 py-2.5 text-[13px] font-extrabold text-white shadow-[0_12px_26px_rgba(244,122,39,.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA681A]"
              >
                <ViewportImage media="(min-width: 1024px)" src={`${ASSET}/calendar.webp`} alt="" width={24} height={24} sizes="20px" className="h-5 w-5 object-contain" />
                Book a Wellness Visit
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>

              <a
                href={phoneHref}
                aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                className="focus-ring inline-flex min-h-[50px] min-w-[178px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#F47A27]/70 bg-white/88 px-5 py-2.5 text-[13px] font-extrabold text-[#154A70] shadow-[0_8px_18px_rgba(19,78,80,.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              >
                <ViewportImage media="(min-width: 1024px)" src={`${ASSET}/phone.webp`} alt="" width={23} height={23} sizes="20px" className="h-5 w-5 object-contain" />
                Call Vetifaction
              </a>
            </motion.div>

            <motion.div
              {...reveal(0.3, 8)}
              className="mt-3.5 flex max-w-[650px] flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-extrabold leading-4 text-[#315C69] xl:text-[12px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <ViewportImage media="(min-width: 1024px)" src={`${ASSET}/home.webp`} alt="" width={24} height={24} sizes="22px" className="h-[22px] w-[22px] object-contain" />
                Comfortable.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ViewportImage media="(min-width: 1024px)" src={`${ASSET}/heart.webp`} alt="" width={24} height={24} sizes="22px" className="h-[22px] w-[22px] object-contain" />
                Convenient.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ViewportImage media="(min-width: 1024px)" src={`${ASSET}/paw.webp`} alt="" width={24} height={24} sizes="22px" className="h-[22px] w-[22px] object-contain" />
                Personalized care—at home.
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET */}
      <div className="relative mx-auto w-full max-w-[900px] px-4 pb-0 pt-5 sm:px-6 sm:pt-7 lg:hidden">
        <div className="relative z-10 mx-auto max-w-[690px] text-center">
          <motion.div {...reveal(0.02, 8)} className="flex items-center justify-center gap-2.5">
            <span className="h-px w-7 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.12em] text-[#F15F2A] sm:text-[11px]">
              Wellness &amp; Preventive Care
            </p>
            <span className="h-px w-7 bg-[#F47A27]" aria-hidden="true" />
          </motion.div>

          <motion.h1
            {...reveal(0.07, 13)}
            className="mt-3 font-display text-[clamp(2.55rem,10vw,4.3rem)] font-semibold leading-[.94] tracking-[-.035em] text-[#154A70]"
          >
            <span className="block">Veterinary Wellness</span>
            <span className="block text-[#F05A28]">Care at Home</span>
          </motion.h1>

          <motion.p
            {...reveal(0.12, 9)}
            className="mx-auto mt-3 max-w-[620px] text-[15.5px] font-extrabold leading-[1.35] text-[#0D6874] sm:text-[16px]"
          >
            Preventive care, personalized for your pet—and delivered where they feel most comfortable.
          </motion.p>

          <motion.div
            {...reveal(0.17, 9)}
            className="mx-auto mt-3 max-w-[650px] space-y-2 text-[12px] font-semibold leading-[1.48] text-[#315C69] sm:text-[13px]"
          >
            <p>Your pet&apos;s health is about more than treating illness.</p>
            <p>
              Regular wellness care helps us understand what is normal for your pet, notice meaningful changes earlier, and build a preventive-care plan around their individual needs.
            </p>
            <p>
              Vetifaction brings personalized veterinary wellness care directly to your home, where your dog or cat can be examined in familiar surroundings.
            </p>
          </motion.div>

          <motion.div {...reveal(0.22, 9)} className="mx-auto mt-4 grid max-w-[620px] gap-2.5 sm:grid-cols-2">
            <Link
              href={bookingConfig.url}
              className="focus-ring group inline-flex min-h-[49px] items-center justify-center gap-2 rounded-full bg-[#F47A27] px-5 py-2.5 text-[13px] font-extrabold text-white shadow-[0_10px_22px_rgba(244,122,39,.22)]"
            >
              <ViewportImage media="(max-width: 1023px)" src={`${ASSET}/calendar.webp`} alt="" width={23} height={23} sizes="20px" className="h-5 w-5 object-contain" />
              Book a Wellness Visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={phoneHref}
              aria-label={`Call Vetifaction at ${contactConfig.phone}`}
              className="focus-ring inline-flex min-h-[49px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/70 bg-white/90 px-5 py-2.5 text-[13px] font-extrabold text-[#154A70]"
            >
              <ViewportImage media="(max-width: 1023px)" src={`${ASSET}/phone.webp`} alt="" width={22} height={22} sizes="20px" className="h-5 w-5 object-contain" />
              Call Vetifaction
            </a>
          </motion.div>

          <motion.div
            {...reveal(0.27, 7)}
            className="mx-auto mt-4 flex max-w-[620px] flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-extrabold text-[#315C69] sm:text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5">
              <ViewportImage media="(max-width: 1023px)" src={`${ASSET}/home.webp`} alt="" width={23} height={23} sizes="20px" className="h-5 w-5 object-contain" />
              Comfortable.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ViewportImage media="(max-width: 1023px)" src={`${ASSET}/heart.webp`} alt="" width={23} height={23} sizes="20px" className="h-5 w-5 object-contain" />
              Convenient.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ViewportImage media="(max-width: 1023px)" src={`${ASSET}/paw.webp`} alt="" width={23} height={23} sizes="20px" className="h-5 w-5 object-contain" />
              Personalized care—at home.
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.988 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.68, delay: 0.11, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-4 mt-4 hidden aspect-[16/9] overflow-hidden sm:-mx-6 sm:mt-5 sm:block"
        >
          <ViewportImage
            media="(min-width: 640px) and (max-width: 1023px)"
            src={`${ASSET}/hero-background.webp`}
            alt="Veterinarian with a family, dog, and cat during an in-home wellness visit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#FFF9EE] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
