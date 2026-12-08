"use client";

import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import { motion, useReducedMotion } from "motion/react";

const ASSET_ROOT = "/images/sick-pet-medical-care/visit-flow-v2";

const symptomGroups = [
  ["Appetite", "Energy", "Vomiting / diarrhea", "Drinking / urination"],
  ["Mobility", "Skin / ears", "Behavior", "Other symptoms"],
];

const nextSteps = [
  "Treatment",
  "Supportive care",
  "Home monitoring",
  "Diagnostic testing",
  "Follow-up",
  "Referral or hospital care",
];

const cards = [
  {
    number: "01",
    numberAsset: `${ASSET_ROOT}/number-01.webp`,
    title: "We Listen",
    subtitle: "What changed?",
    surfaceClass: "border-[#F0DEC2] bg-[linear-gradient(180deg,#FFFBF3_0%,#FFF8EA_100%)]",
    body: "We start with your observations, medical history, medications, previous conditions, and when the current problem began.",
  },
  {
    number: "02",
    numberAsset: `${ASSET_ROOT}/number-02.webp`,
    title: "We Examine",
    subtitle: "What is your pet telling us now?",
    surfaceClass: "border-[#CDE7EE] bg-[linear-gradient(180deg,#F5FCFF_0%,#FFFFFF_100%)]",
    body: "Your veterinarian evaluates your pet in the context of the symptoms and history. The examination helps determine which findings are most important and whether anything suggests that home care may not be enough.",
  },
  {
    number: "03",
    numberAsset: `${ASSET_ROOT}/number-03.webp`,
    title: "We Decide What Comes Next",
    subtitle: "The next step depends on what we find.",
    surfaceClass: "border-[#B9E6D7] bg-[linear-gradient(180deg,#F0FFFA_0%,#DFF8F0_100%)]",
    body: "",
  },
] as const;

function Connector({ vertical = false }: { vertical?: boolean }) {
  return (
    <div className={vertical ? "flex h-9 items-center justify-center" : "flex items-center justify-center"} aria-hidden="true">
      <ViewportImage
        media={vertical ? "(max-width: 1023px)" : "(min-width: 1024px)"}
        src={`${ASSET_ROOT}/arrow.webp`}
        alt=""
        width={72}
        height={36} sizes="56px"
        className={vertical ? "h-8 w-12 rotate-90 object-contain" : "h-8 w-12 object-contain xl:h-9 xl:w-14"}
      />
    </div>
  );
}

export default function SickPetCarePathway() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="sick-pet-visit-flow-title"
      className="relative isolate overflow-hidden border-b border-[#0B5360]/10 bg-[#EAF7FB] px-3 py-7 sm:px-5 sm:py-8 md:px-7 lg:px-8 lg:py-8 xl:px-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.86),transparent_54%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#F47A27]/25" />

      <div className="relative mx-auto w-full max-w-[1540px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[940px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5 text-[#F15F2A]">
            <span className="h-px w-8 bg-current sm:w-10" aria-hidden="true" />
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.12em] sm:text-[10px]">
              What Happens During a Sick-Pet Visit?
            </p>
          </div>

          <h2
            id="sick-pet-visit-flow-title"
            className="mx-auto mt-1.5 max-w-[920px] font-display text-[clamp(1.95rem,6vw,2.95rem)] font-semibold leading-[.98] tracking-[-.025em] text-[#153F58] sm:text-[clamp(2.15rem,4.7vw,3.15rem)] lg:text-[clamp(2.35rem,2.65vw,3.15rem)]"
          >
            From “Something Is Wrong” to a Clearer Next Step
          </h2>

          <p className="mx-auto mt-2 max-w-[820px] text-[13.5px] font-medium leading-[1.4] text-[#4C727D] sm:text-[13px] lg:text-[13px]">
            We follow a simple and thoughtful process to understand what is happening and create a plan that fits your pet&apos;s needs.
          </p>
        </motion.header>

        {/* Desktop / landscape tablet — one visible card per step.
            The old transparent artwork sat inside a second shadowed wrapper,
            which created the accidental “card inside a card” appearance. */}
        <div className="mt-6 hidden lg:grid lg:grid-cols-[1fr_48px_1fr_48px_1fr] lg:items-stretch xl:grid-cols-[1fr_58px_1fr_58px_1fr] 2xl:grid-cols-[1fr_64px_1fr_64px_1fr]">
          {cards.map((card, index) => (
            <div key={card.number} className="contents">
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.44, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className="flex h-full min-w-0 flex-col"
              >
                <div className="flex min-h-[64px] items-start gap-3 px-2 xl:min-h-[68px] xl:px-3">
                  <ViewportImage media="(min-width: 1024px)" src={card.numberAsset} alt={card.number} width={58} height={58} sizes="48px" className="h-11 w-11 shrink-0 object-contain xl:h-12 xl:w-12" />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-display text-[20px] font-semibold leading-[1.02] tracking-[-.018em] text-[#153F58] xl:text-[23px]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[9.5px] font-extrabold uppercase tracking-[.04em] text-[#4A6871] xl:text-[10.5px]">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <div className={`mt-2 flex min-h-[220px] flex-1 flex-col rounded-[22px] border p-4 shadow-[0_9px_22px_rgba(24,74,86,.055)] xl:min-h-[230px] xl:p-5 ${card.surfaceClass}`}>
                  {card.body ? (
                    <p className="text-[13.5px] font-medium leading-[1.42] text-[#466A74] xl:text-[13px]">
                      {card.body}
                    </p>
                  ) : null}

                  {card.number === "01" ? (
                    <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 xl:gap-x-4">
                      {symptomGroups.flat().map((item) => (
                        <div key={item} className="flex items-center gap-2 text-[10px] font-semibold leading-[1.25] text-[#4A6E76] xl:text-[10.8px]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47A27]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {card.number === "03" ? (
                    <ul className="space-y-1.5">
                      {nextSteps.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-[13.5px] font-semibold leading-[1.28] text-[#476D74] xl:text-[12.5px]">
                          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#D6F3E9] text-[9px] font-black text-[#14937A]">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </motion.article>

              {index < cards.length - 1 ? <Connector /> : null}
            </div>
          ))}
        </div>

        {/* Mobile + portrait tablet */}
        <div className="mx-auto mt-5 grid max-w-[760px] gap-0 lg:hidden">
          {cards.map((card, index) => (
            <div key={card.number}>
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.42, delay: reduceMotion ? 0 : index * 0.05 }}
                className="min-w-0"
              >
                <div className="flex items-start gap-3 px-1 sm:px-2">
                  <ViewportImage media="(max-width: 1023px)" src={card.numberAsset} alt={card.number} width={54} height={54} sizes="44px" className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11" />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-display text-[21px] font-semibold leading-[1.02] text-[#153F58] sm:text-[24px]">{card.title}</h3>
                    <p className="mt-1 text-[9.5px] font-extrabold uppercase tracking-[.04em] text-[#4A6871] sm:text-[10.5px]">{card.subtitle}</p>
                  </div>
                </div>

                <div className={`mt-2 rounded-[20px] border p-4 shadow-[0_8px_20px_rgba(24,74,86,.05)] sm:p-5 ${card.surfaceClass}`}>
                  {card.body ? (
                    <p className="text-[13.5px] font-medium leading-[1.42] text-[#466A74] sm:text-[13px]">{card.body}</p>
                  ) : null}

                  {card.number === "01" ? (
                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
                      {symptomGroups.flat().map((item) => (
                        <div key={item} className="flex items-center gap-2 text-[10px] font-semibold leading-[1.25] text-[#4A6E76] sm:text-[10.8px]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47A27]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {card.number === "03" ? (
                    <ul className="grid gap-1.5 sm:grid-cols-2">
                      {nextSteps.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-[12.5px] font-semibold text-[#476D74] sm:text-[12px]">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D6F3E9] text-[8px] font-black text-[#14937A]">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </motion.article>
              {index < cards.length - 1 ? <Connector vertical /> : null}
            </div>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.12 }}
          className="mx-auto mt-4 grid max-w-[980px] grid-cols-1 items-center gap-1.5 rounded-[18px] sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-2 border border-[#EFDDBB] bg-[#FFF7E7] px-4 py-2.5 shadow-[0_7px_20px_rgba(24,74,86,.05)] sm:px-6 lg:mt-5 lg:px-8"
        >
          <div className="flex items-center justify-center gap-2">
            <Image src={`${ASSET_ROOT}/chat-icon.webp`} alt="" width={34} height={34} sizes="32px" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
            <span className="font-display text-[15px] font-semibold text-[#153F58] sm:text-[17px]">Listen</span>
          </div>
          <Image src={`${ASSET_ROOT}/arrow.webp`} alt="" width={38} height={19} sizes="32px" className="mx-auto h-4 w-8 rotate-90 object-contain sm:rotate-0" />
          <div className="flex items-center justify-center gap-2">
            <Image src={`${ASSET_ROOT}/stethoscope-icon.webp`} alt="" width={34} height={34} sizes="32px" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
            <span className="font-display text-[15px] font-semibold text-[#153F58] sm:text-[17px]">Examine</span>
          </div>
          <Image src={`${ASSET_ROOT}/arrow.webp`} alt="" width={38} height={19} sizes="32px" className="mx-auto h-4 w-8 rotate-90 object-contain sm:rotate-0" />
          <div className="flex items-center justify-center gap-2">
            <Image src={`${ASSET_ROOT}/clipboard-icon.webp`} alt="" width={34} height={34} sizes="32px" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
            <span className="font-display text-[15px] font-semibold text-[#153F58] sm:text-[17px]">Decide</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
