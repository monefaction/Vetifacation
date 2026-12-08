"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";

const ASSET_BASE = "/images/in-home-pet-euthanasia/final-cta";

export default function EuthanasiaFinalCta() {
  const reduceMotion = useReducedMotion();
  const tel = contactConfig.phone ? contactConfig.phone.replace(/[^+\d]/g, "") : "";

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: reduceMotion
      ? undefined
      : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section
      id="euthanasia-final-cta"
      aria-labelledby="euthanasia-final-cta-title"
      className="relative isolate overflow-hidden bg-[#FBF7ED] px-4 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-7 lg:px-8 lg:pb-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-2 -z-10 h-72 w-72 rounded-full bg-[#BBDDD8]/28 blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 -z-10 h-72 w-72 rounded-full bg-[#E8C878]/18 blur-xl md:blur-3xl"
      />

      <motion.div
        {...reveal}
        className="relative mx-auto max-w-[1380px] overflow-visible rounded-[32px] border border-[#D8641F]/20 bg-[#F47A27] shadow-[0_28px_75px_rgba(42,78,72,.16)] sm:rounded-[40px] lg:rounded-[48px]"
      >
        {/* Decorative geometry inspired by the approved visual reference. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="absolute -left-24 -top-32 h-[310px] w-[310px] rounded-full border border-white/30" />
          <div className="absolute left-[40%] -top-[155px] hidden h-[370px] w-[370px] rounded-[45%] border border-white/28 lg:block" />
          <div className="absolute -right-16 bottom-[-105px] h-[260px] w-[260px] rounded-full bg-[#E96C20]/45" />
          <Image
            src={`${ASSET_BASE}/paw-icon.webp`}
            alt=""
            width={220}
            height={220} sizes="220px"
            className="absolute -right-8 bottom-0 h-[190px] w-[190px] object-contain opacity-[0.055] sm:h-[220px] sm:w-[220px]"
          />
        </div>

        <div className="relative grid min-h-[560px] items-center gap-3 px-5 pb-0 pt-8 sm:px-8 sm:pt-10 md:min-h-[430px] md:grid-cols-[1.05fr_.95fr] md:px-9 md:py-9 lg:min-h-[500px] lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:py-10 xl:min-h-[520px] xl:px-14">
          <div className="relative z-20 mx-auto w-full max-w-[730px] text-center md:mx-0 md:max-w-[700px] md:pr-2 md:text-left lg:pr-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-4 py-2 text-[0.64rem] font-extrabold uppercase tracking-[0.15em] text-[#FFF8E9] backdrop-blur-sm sm:text-[0.68rem]">
              <span aria-hidden="true" className="text-[0.9rem] leading-none text-[#FFE5A7]">♡</span>
              Care. Comfort. Compassion.
            </div>

            <h2
              id="euthanasia-final-cta-title"
              className="mt-5 font-display text-[clamp(2.45rem,7.6vw,4.1rem)] font-medium leading-[0.94] tracking-[-0.032em] text-[#FFF8E9] md:text-[clamp(2.65rem,4.3vw,4.6rem)] lg:max-w-[720px]"
            >
              Compassionate End-of-Life Care
              <span className="block">in the Comfort of Home.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-[620px] text-[16px] font-semibold leading-6 text-white/95 sm:text-[0.95rem] md:mx-0 md:max-w-[590px] md:text-base md:leading-7">
              When the time comes, we are here to support your family with clear information,
              gentle guidance, and compassionate care.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
              <Link
                href="/contact"
                className="focus-ring inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-[#0F4E53]/10 bg-[#FFF8E9] px-5 text-sm font-extrabold text-[#E9561B] shadow-[0_12px_30px_rgba(80,52,28,.14)] transition duration-300 hover:-translate-y-0.5 hover:bg-white motion-reduce:transform-none sm:min-w-[255px]"
              >
                <Image
                  src={`${ASSET_BASE}/calendar-icon.webp`}
                  alt=""
                  width={26}
                  height={26} sizes="20px"
                  className="h-5 w-5 object-contain"
                />
                <span>Request In-Home Euthanasia</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              {tel ? (
                <a
                  href={`tel:${tel}`}
                  className="focus-ring inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-white/80 bg-white/10 px-5 text-sm font-extrabold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0F4E53] motion-reduce:transform-none sm:min-w-[190px]"
                >
                  <Image
                    src={`${ASSET_BASE}/phone-icon.webp`}
                    alt=""
                    width={26}
                    height={26} sizes="20px"
                    className="h-5 w-5 object-contain"
                  />
                  <span>Call Vetifaction</span>
                </a>
              ) : null}
            </div>

            <div className="mx-auto mt-6 flex max-w-[620px] items-start justify-center gap-2.5 text-[0.7rem] font-bold leading-5 text-white/95 sm:text-[0.76rem] md:mx-0 md:justify-start">
              <Image
                src={`${ASSET_BASE}/paw-icon.webp`}
                alt=""
                width={26}
                height={26} sizes="22px"
                className="mt-px h-[22px] w-[22px] shrink-0 object-contain"
              />
              <span>Greater Houston • Dogs &amp; Cats • Personalized, family-centered care</span>
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-3 h-[285px] w-full max-w-[660px] sm:h-[350px] md:mt-0 md:h-[390px] md:max-w-none lg:h-[520px] xl:h-[555px]">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 h-[72%] w-[96%] -translate-x-1/2 rounded-t-[48%] bg-[#FFF8E9]/94 md:left-[53%] md:w-[104%] lg:h-[76%] lg:w-[108%]"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 h-16 w-[78%] -translate-x-1/2 rounded-[50%] bg-[#0F4E53]/15 blur-lg md:blur-2xl md:left-[54%] lg:h-20"
            />

            <Image
              src={`${ASSET_BASE}/euthanasia-final-cta-vet-owner-cat.webp`}
              alt="Veterinary professional with pet owner and cat representing compassionate in-home end-of-life care"
              fill
              sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 46vw"
              className="pointer-events-none object-contain object-bottom drop-shadow-[0_24px_34px_rgba(65,55,39,.18)] md:translate-x-[2%] md:scale-[1.08] lg:translate-x-[5%] lg:-translate-y-[6%] lg:scale-[1.12] xl:translate-x-[7%] xl:-translate-y-[7%] xl:scale-[1.15]"
            />

            <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0F4E53]/10 bg-white/95 px-4 py-2.5 text-center shadow-[0_12px_28px_rgba(42,78,72,.13)] backdrop-blur md:bottom-1 md:left-[50%] lg:bottom-3">
              <p className="font-display text-[0.92rem] font-semibold leading-none text-[#0F4E53] sm:text-base">
                A gentler goodbye at home
              </p>
              <p className="mt-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-[#F47A27]">
                Vetifaction
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
