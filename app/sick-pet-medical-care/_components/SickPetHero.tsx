"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";

const ASSET = "/images/sick-pet-medical-care/hero";

export default function SickPetHero() {
  const reduceMotion = useReducedMotion();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 12) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="sick-pet-hero-title"
      className="relative isolate overflow-hidden border-b border-[#0D5155]/10 bg-[#FFF9EE]"
    >
      <Image
        src={`${ASSET}/background-v2.webp`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-30 object-cover object-center"
      />

      {/* DESKTOP / LARGE TABLET */}
      <div className="relative mx-auto hidden h-[515px] w-full max-w-[1920px] overflow-hidden xl:block 2xl:h-[535px]">
        {/* right photographic panel */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 30, scale: 1.015 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 right-0 z-0 w-[50.5%] overflow-hidden"
          style={{ clipPath: "ellipse(87% 112% at 98% 50%)" }}
        >
          <ViewportImage
            media="(min-width: 1280px)"
            src={`${ASSET}/vet-dog.webp`}
            alt="Veterinarian gently examining a quiet dog during an in-home sick pet visit"
            fill
            priority
            sizes="51vw"
            className="object-cover object-[49%_52%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,249,238,.14),rgba(255,249,238,0)_20%)]" />
        </motion.div>

        {/* soft organic bridge between text and photo */}
        <div className="pointer-events-none absolute left-[43.8%] top-[-24%] z-[2] h-[148%] w-[15%] rounded-[48%] bg-[#FFF9EE]/95 shadow-[14px_0_30px_rgba(255,249,238,.35)]" />

        {/* copy block */}
        <div className="relative z-10 flex h-full w-[54%] items-center px-[clamp(3.5rem,5.5vw,7rem)] pr-5">
          <div className="w-full max-w-[660px] pb-1">
            <motion.div {...reveal(0.02, 8)} className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#F47A27]" aria-hidden="true" />
              <p className="font-subheading text-[12px] font-extrabold uppercase tracking-[.12em] text-[#F15F2A] xl:text-[13px]">
                Sick Pet &amp; Medical Care
              </p>
            </motion.div>

            <motion.h1
              id="sick-pet-hero-title"
              {...reveal(0.08, 14)}
              className="mt-4 max-w-[640px] font-display text-[clamp(3rem,3.9vw,4.75rem)] font-semibold leading-[.98] tracking-[-.035em] text-[#153D59]"
            >
              <span className="block">When Your Pet Isn&apos;t</span>
              <span className="block">Acting Like Themselves,</span>
              <span className="block text-[#F05A28]">We Come to Them.</span>
            </motion.h1>

            <motion.div
              {...reveal(0.15, 10)}
              className="mt-4 max-w-[620px] space-y-3 text-[14px] font-semibold leading-[1.42] text-[#315C69] xl:text-[15px]"
            >
              <p>
                You may not know exactly what is wrong — you may simply know that something has changed.
              </p>
              <p>
                Vetifaction provides in-home veterinary assessment for dogs and cats experiencing new or worsening medical concerns, helping you understand what deserves attention and what should happen next.
              </p>
            </motion.div>

            <motion.div {...reveal(0.23, 10)} className="mt-5 flex flex-wrap items-center gap-3.5">
              <Link
                href={bookingConfig.url}
                className="focus-ring group inline-flex min-h-[52px] min-w-[250px] items-center justify-center gap-2.5 rounded-full bg-[#F47A27] px-6 py-2.5 text-[14px] font-extrabold text-white shadow-[0_12px_26px_rgba(244,122,39,.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA681A]"
              >
                <ViewportImage media="(min-width: 1280px)" src={`${ASSET}/calendar.webp`} alt="" width={26} height={26} sizes="22px" className="h-[22px] w-[22px] object-contain" />
                Schedule a Sick Pet Visit
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>

              <a
                href={phoneHref}
                aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                className="focus-ring inline-flex min-h-[52px] min-w-[190px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#F47A27]/70 bg-white/80 px-6 py-2.5 text-[14px] font-extrabold text-[#153D59] shadow-[0_8px_18px_rgba(19,78,80,.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              >
                <ViewportImage media="(min-width: 1280px)" src={`${ASSET}/phone.webp`} alt="" width={24} height={24} sizes="20px" className="h-5 w-5 object-contain" />
                Call Vetifaction
              </a>
            </motion.div>

            <motion.div
              {...reveal(0.31, 8)}
              className="mt-4 flex max-w-[620px] items-center gap-2.5 text-[12px] font-semibold leading-4 text-[#476E76] xl:text-[13px]"
            >
              <ViewportImage media="(min-width: 1280px)" src={`${ASSET}/paw.webp`} alt="" width={40} height={40} sizes="36px" className="h-9 w-9 shrink-0 object-contain" />
              <span>In-home veterinary care for sick dogs and cats throughout Greater Houston.</span>
            </motion.div>
          </div>
        </div>

        {/* boundary paw badge */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute left-[49.7%] top-[54px] z-20 flex h-[94px] w-[94px] -translate-x-1/2 items-center justify-center rounded-full border border-[#F2DFC3] bg-[#FFF4DF]/95 shadow-[0_12px_30px_rgba(53,81,73,.10)]"
        >
          <ViewportImage media="(min-width: 1280px)" src={`${ASSET}/paw.webp`} alt="" width={56} height={56} sizes="48px" className="h-[48px] w-[48px] object-contain" />
        </motion.div>
      </div>

      {/* MOBILE / TABLET */}
      <div className="relative mx-auto w-full max-w-[980px] px-4 pb-0 pt-5 sm:px-6 sm:pt-7 xl:hidden">
        <div className="relative z-10 mx-auto max-w-[700px] text-center">
          <motion.div {...reveal(0.02, 8)} className="flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.13em] text-[#F15F2A] sm:text-[11px]">
              Sick Pet &amp; Medical Care
            </p>
          </motion.div>

          <motion.h1
            {...reveal(0.08, 14)}
            className="mt-3 font-display text-[clamp(2.05rem,9.2vw,4rem)] font-semibold leading-[.96] tracking-[-.035em] text-[#153D59]"
          >
            <span className="block">When Your Pet Isn&apos;t</span>
            <span className="block">Acting Like Themselves,</span>
            <span className="block text-[#F05A28]">We Come to Them.</span>
          </motion.h1>

          <motion.div
            {...reveal(0.15, 10)}
            className="mx-auto mt-4 max-w-[620px] space-y-2.5 text-[13px] font-semibold leading-[1.45] text-[#315C69] sm:text-[14px]"
          >
            <p>You may not know exactly what is wrong — you may simply know that something has changed.</p>
            <p>
              Vetifaction provides in-home veterinary assessment for dogs and cats experiencing new or worsening medical concerns, helping you understand what deserves attention and what should happen next.
            </p>
          </motion.div>

          <motion.div {...reveal(0.22, 10)} className="mx-auto mt-5 grid max-w-[680px] gap-2.5 sm:grid-cols-2">
            <Link
              href={bookingConfig.url}
              className="focus-ring group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#F47A27] px-5 py-2.5 text-[13px] font-extrabold text-white shadow-[0_10px_22px_rgba(244,122,39,.22)]"
            >
              <ViewportImage media="(max-width: 1279px)" src={`${ASSET}/calendar.webp`} alt="" width={24} height={24} sizes="20px" className="h-5 w-5 object-contain" />
              Schedule a Sick Pet Visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={phoneHref}
              className="focus-ring inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/70 bg-white/90 px-5 py-2.5 text-[13px] font-extrabold text-[#153D59]"
            >
              <ViewportImage media="(max-width: 1279px)" src={`${ASSET}/phone.webp`} alt="" width={22} height={22} sizes="20px" className="h-5 w-5 object-contain" />
              Call Vetifaction
            </a>
          </motion.div>

          <motion.div {...reveal(0.29, 8)} className="mx-auto mt-4 flex max-w-[560px] items-center justify-center gap-2 text-left text-[11px] font-semibold leading-4 text-[#4F7076] sm:text-[12px]">
            <ViewportImage media="(max-width: 1279px)" src={`${ASSET}/paw.webp`} alt="" width={34} height={34} sizes="32px" className="h-8 w-8 shrink-0 object-contain" />
            <span>In-home veterinary care for sick dogs and cats throughout Greater Houston.</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-3 h-[230px] w-full max-w-[760px] sm:h-[320px] md:h-[390px] lg:h-[430px]"
        >
          <ViewportImage
            media="(max-width: 1279px)"
            src={`${ASSET}/vet-dog-cutout.webp`}
            alt="Veterinarian gently comforting a quiet dog during an in-home sick pet visit"
            fill
            priority
            sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), 760px"
            className="object-contain object-bottom"
          />
        </motion.div>
      </div>
    </section>
  );
}
