"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const cards = [
  {
    number: "/images/senior-care/whole-senior-pet/elegant_pastel_blue_serif_01.webp",
    icon: "/images/senior-care/whole-senior-pet/glossy_blue_stethoscope_icon.webp",
    title: "Health & Diagnostics",
    description:
      "Blood, urine, vital signs, and other appropriate testing can help identify or monitor internal changes.",
    tone: "bg-[#EDF9FE] border-[#CFE7F1]",
    glow: "bg-[#DFF4FB]",
  },
  {
    number: "/images/senior-care/whole-senior-pet/elegant_peach_serif_number_02.webp",
    icon: "/images/senior-care/whole-senior-pet/glossy_orange_dog_bone_icon.webp",
    title: "Mobility & Comfort",
    description:
      "Movement, stiffness, pain, strength, and ability to navigate the home all influence quality of life.",
    tone: "bg-[#FFF8EA] border-[#F1DFC2]",
    glow: "bg-[#FFF0D6]",
  },
  {
    number: "/images/senior-care/whole-senior-pet/elegant_mint_serif_number_03.webp",
    icon: "/images/senior-care/whole-senior-pet/glossy_teal_pet_bowl_icon.webp",
    title: "Nutrition & Body Condition",
    description:
      "Appetite, hydration, weight, muscle condition, and medical needs should be considered together.",
    tone: "bg-[#F0FAF4] border-[#D3E8DA]",
    glow: "bg-[#E3F4E8]",
  },
  {
    number: "/images/senior-care/whole-senior-pet/elegant_peach_serif_04.webp",
    icon: "/images/senior-care/whole-senior-pet/glossy_orange_heart_icon.webp",
    title: "Behavior & Daily Function",
    description:
      "Sleep, interaction, cognition, toileting, routines, and enjoyment can provide valuable clues about changing health.",
    tone: "bg-[#FFF6F1] border-[#F2D8CB]",
    glow: "bg-[#FFEAE1]",
  },
] as const;

export default function SeniorCareBenefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="whole-senior-pet-title"
      className="relative isolate overflow-hidden border-b border-[#164F57]/10 bg-[#FFFDF8] px-3 py-7 sm:px-5 sm:py-8 lg:px-8 lg:py-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-[-90px] h-52 w-52 rounded-full bg-[#CDEAF3]/30 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-[-110px] h-56 w-56 rounded-full bg-[#FFE1BF]/30 blur-xl md:blur-3xl" />

      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={320}
        height={320} sizes="190px"
        className="pointer-events-none absolute -bottom-14 -left-12 z-0 h-[145px] w-[145px] -rotate-12 object-contain opacity-40 sm:h-[190px] sm:w-[190px]"
      />
      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={320}
        height={320} sizes="190px"
        className="pointer-events-none absolute -bottom-14 -right-12 z-0 h-[145px] w-[145px] rotate-[168deg] object-contain opacity-40 sm:h-[190px] sm:w-[190px]"
      />

      <div className="relative mx-auto w-full max-w-[1500px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1100px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.16em] text-[#F47A27] sm:text-[11px] lg:text-[12px]">
              Care Beyond a Single Test
            </p>
          </div>

          <h2
            id="whole-senior-pet-title"
            className="mt-2 font-display text-[clamp(1.9rem,6vw,3rem)] font-semibold leading-[1.02] tracking-[-.03em] text-[#123F54] sm:text-[clamp(2.15rem,4.8vw,3.25rem)] lg:text-[clamp(2.35rem,3vw,3.45rem)]"
          >
            Good Senior Care Connects the Medical Picture With Everyday Life.
          </h2>

          <p className="mx-auto mt-3 max-w-[930px] text-[14.5px] font-medium leading-[1.55] text-[#456A76] sm:text-[13px] lg:text-[14px]">
            A senior visit should not focus only on laboratory values. The goal is to understand how the pet is doing <strong>inside and outside the body</strong>.
          </p>
        </motion.div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:mt-6 lg:grid-cols-4 lg:gap-4 xl:gap-4">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.46, delay: reduceMotion ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`group relative min-h-[220px] overflow-hidden rounded-[22px] border p-3.5 pt-4 shadow-[0_12px_32px_rgba(28,74,79,.07)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(28,74,79,.11)] sm:min-h-[238px] sm:p-[18px] lg:min-h-[246px] ${card.tone}`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/48 to-transparent" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <Image
                  src={card.number}
                  alt={`0${index + 1}`}
                  width={180}
                  height={140} sizes="78px"
                  className="h-auto w-[60px] object-contain sm:w-[72px] lg:w-[78px]"
                />

                <div className={`grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,.8),0_8px_22px_rgba(17,72,81,.06)] sm:h-[68px] sm:w-[68px] ${card.glow}`}>
                  <Image
                    src={card.icon}
                    alt=""
                    width={90}
                    height={90} sizes="54px"
                    className="h-[47px] w-[47px] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[54px] sm:w-[54px]"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-2.5 text-left sm:mt-3">
                <h3 className="font-display text-[18px] font-semibold leading-[1.02] tracking-[-.025em] text-[#123F54] sm:text-[20px] lg:text-[20px] xl:text-[21px]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13.5px] font-medium leading-[1.45] text-[#54717A] sm:text-[12.5px] lg:text-[12.5px] xl:text-[13px]">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-[18px] flex max-w-[1130px] items-center justify-center gap-3 rounded-[20px] border border-[#EADCC9] bg-[#FFF8EC] px-4 py-3 shadow-[0_10px_28px_rgba(35,75,76,.07)] sm:gap-4 sm:px-6 sm:py-3.5"
        >
          <Image
            src="/images/senior-care/aging-deserves/glossy_orange_paw_print_icon.webp"
            alt=""
            width={72}
            height={72} sizes="48px"
            className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <div className="text-left sm:text-center">
            <p className="font-display text-[18px] font-semibold leading-[1.05] tracking-[-.018em] text-[#123F54] sm:text-[22px]">
              Numbers matter.
            </p>
            <p className="mt-0.5 text-[13.5px] font-bold leading-[1.4] text-[#315F68] sm:text-[13px]">
              So does whether your pet can still comfortably reach their favorite bed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
