"use client";

import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";

const iconClass = "h-5 w-5 shrink-0 object-contain sm:h-[22px] sm:w-[22px]";

export default function EuthanasiaHero() {
  const reduceMotion = useReducedMotion();
  const tel = contactConfig.phone ? contactConfig.phone.replace(/[^+\d]/g, "") : "";

  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: reduceMotion
      ? undefined
      : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8EE] text-[#0F4C79]">
      {/* Desktop reference artwork */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <ViewportImage
          media="(min-width: 1024px)"
          src="/images/in-home-pet-euthanasia/hero/hero-background.webp"
          alt=""
          fill
          priority
          quality={96}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,249,239,.98)_0%,rgba(255,249,239,.95)_31%,rgba(255,249,239,.77)_40%,rgba(255,249,239,.16)_52%,rgba(255,249,239,0)_62%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:flex lg:min-h-[520px] lg:items-center lg:px-12 lg:py-7 xl:min-h-[545px] xl:px-16 2xl:min-h-[565px] 2xl:px-20">
        <div className="w-full pt-6 lg:w-[47%] lg:max-w-[690px] lg:pt-0 xl:w-[46%]">
          <motion.div
            {...rise(0)}
            className="mb-2.5 flex items-center gap-2.5 text-[0.64rem] font-extrabold uppercase tracking-[0.08em] text-[#F45B24] sm:text-[0.72rem] lg:text-[0.7rem]"
          >
            <span className="h-px w-7 bg-[#F45B24] sm:w-8" aria-hidden="true" />
            In-Home Pet Euthanasia
            <span className="hidden h-px w-7 bg-[#F45B24] sm:block" aria-hidden="true" />
          </motion.div>

          <motion.h1
            {...rise(0.05)}
            className="font-display font-semibold leading-[0.96] tracking-[-0.035em] text-[#0F4C79]"
          >
            <span className="block text-[2.38rem] sm:text-[2.9rem] md:text-[3.28rem] lg:text-[3.05rem] xl:text-[3.38rem] 2xl:text-[3.58rem]">
              A Peaceful Goodbye,
            </span>
            <span className="mt-0.5 block text-[2.38rem] sm:text-[2.9rem] md:text-[3.28rem] lg:text-[3.05rem] xl:text-[3.38rem] 2xl:text-[3.58rem]">
              Surrounded by the People
            </span>
            <span className="mt-0.5 block text-[2.38rem] text-[#F45B24] sm:text-[2.9rem] md:text-[3.28rem] lg:text-[3.05rem] xl:text-[3.38rem] 2xl:text-[3.58rem]">
              and Places They Know.
            </span>
          </motion.h1>

          <motion.div
            {...rise(0.1)}
            className="mt-3.5 max-w-[625px] space-y-1.5 text-[0.86rem] font-semibold leading-[1.38] text-[#245A72] sm:text-[0.94rem] md:text-[0.98rem] lg:text-[0.86rem] xl:text-[0.92rem] 2xl:text-[0.96rem]"
          >
            <p>
              When the time comes, Vetifaction provides compassionate in-home euthanasia for dogs and cats in familiar surroundings.
            </p>
            <p>
              Your pet can remain in the place where they feel safe—close to the people they know, without an unnecessary final trip to a clinic.
            </p>
            <p>
              We guide you through the process carefully, answer your questions, and give your family the time and privacy needed for a deeply personal goodbye.
            </p>
          </motion.div>

          <motion.div {...rise(0.15)} className="mt-4">
            <Link
              href="/contact"
              className="focus-ring inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F45B24] px-5 py-2.5 text-center text-[0.84rem] font-extrabold text-white shadow-[0_10px_22px_rgba(244,91,36,.22)] transition hover:-translate-y-0.5 hover:bg-[#F47A27] sm:w-auto sm:min-w-[250px] sm:text-[0.88rem]"
            >
              <Image
                src="/images/in-home-pet-euthanasia/hero/calendar-paw.webp"
                alt=""
                width={28}
                height={28} sizes="28px"
                className={iconClass}
              />
              Request In-Home Euthanasia
              <span aria-hidden="true" className="text-base leading-none">→</span>
            </Link>

            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:max-w-[515px]">
              <Link
                href="#is-it-time"
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/55 bg-white/88 px-4 py-2.5 text-center text-[0.82rem] font-extrabold text-[#0F4C79] shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#F47A27] hover:bg-white"
              >
                <Image
                  src="/images/in-home-pet-euthanasia/hero/heart-paw.webp"
                  alt=""
                  width={28}
                  height={28} sizes="28px"
                  className={iconClass}
                />
                I&apos;m Not Sure If It&apos;s Time
              </Link>

              {tel ? (
                <a
                  href={`tel:${tel}`}
                  className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/55 bg-white/88 px-4 py-2.5 text-center text-[0.82rem] font-extrabold text-[#0F4C79] shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#F47A27] hover:bg-white"
                >
                  <Image
                    src="/images/in-home-pet-euthanasia/hero/phone-call.webp"
                    alt=""
                    width={28}
                    height={28} sizes="28px"
                    className={iconClass}
                  />
                  Call Vetifaction
                </a>
              ) : null}
            </div>
          </motion.div>

          <motion.div
            {...rise(0.2)}
            className="mt-3 flex items-center gap-2 text-[0.7rem] font-extrabold leading-5 text-[#245A72] sm:text-[0.76rem] lg:text-[0.72rem] xl:text-[0.76rem]"
          >
            <Image
              src="/images/in-home-pet-euthanasia/hero/paw-print.webp"
              alt=""
              width={28}
              height={28} sizes="24px"
              className="h-6 w-6 shrink-0 object-contain"
            />
            <p>Greater Houston • Dogs &amp; Cats • Veterinarian-guided end-of-life care</p>
          </motion.div>
        </div>

        {/* Tablet visual only. Hidden on mobile; desktop uses the full background artwork above. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-8 mt-5 hidden h-[400px] overflow-hidden md:block lg:hidden"
        >
          <ViewportImage
            media="(min-width: 768px) and (max-width: 1023px)"
            src="/images/in-home-pet-euthanasia/hero/hero-background.webp"
            alt="Veterinarian and family comforting a senior dog at home"
            fill
            priority
            quality={96}
            sizes="100vw"
            className="object-cover object-[67%_center] sm:object-[68%_center]"
          />
          <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#FFF8EE] to-transparent" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
