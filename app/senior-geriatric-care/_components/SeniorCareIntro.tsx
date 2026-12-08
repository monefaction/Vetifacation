"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const items = [
  {
    title: "Mobility",
    description: "Slower rising, stiffness, difficulty with stairs, less jumping, or changes in balance.",
    icon: "/images/senior-care/aging-deserves/glossy_orange_retriever_icon.webp",
    tone: "bg-[#FFF7EC] border-[#F6D7B9]",
    iconShell: "bg-[#FFF0E2]",
  },
  {
    title: "Appetite & Weight",
    description: "Eating differently, unexplained weight change, or gradual muscle loss.",
    icon: "/images/senior-care/aging-deserves/glossy_orange_pet_food_bowl.webp",
    tone: "bg-[#FFF8EE] border-[#F7DEC3]",
    iconShell: "bg-[#FFF0DF]",
  },
  {
    title: "Drinking & Urination",
    description: "Changes in thirst, frequency, accidents, or urinary habits.",
    icon: "/images/senior-care/aging-deserves/glossy_blue_water_droplet_icon.webp",
    tone: "bg-[#F3FBFF] border-[#CFE7F0]",
    iconShell: "bg-[#E7F7FC]",
  },
  {
    title: "Rest & Breathing",
    description: "Difficulty settling, nighttime restlessness, coughing, or changes in resting breathing.",
    icon: "/images/senior-care/aging-deserves/teal_crescent_moon_and_golden_sparkles.webp",
    tone: "bg-[#F1FBF8] border-[#CDE8E1]",
    iconShell: "bg-[#E1F6F1]",
  },
  {
    title: "Behavior",
    description: "New anxiety, confusion, hiding, irritability, or changes in interaction.",
    icon: "/images/senior-care/aging-deserves/glossy_orange_brain_icon.webp",
    tone: "bg-[#FFF7F2] border-[#F2D8CC]",
    iconShell: "bg-[#FFF0E9]",
  },
  {
    title: "Daily Function",
    description: "Difficulty reaching food, water, sleeping areas, outdoor spaces, or litter boxes.",
    icon: "/images/senior-care/aging-deserves/glossy_blue_paw_print_house_icon.webp",
    tone: "bg-[#F1FAFF] border-[#CEE5F0]",
    iconShell: "bg-[#E4F4FB]",
  },
] as const;

export default function SeniorCareIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="aging-deserves-title"
      className="relative isolate overflow-hidden border-b border-[#0E5360]/10 bg-[linear-gradient(180deg,#EAF9FE_0%,#F3FCFF_58%,#F8FCF5_100%)] px-3 py-7 sm:px-5 sm:py-8 lg:px-8 lg:py-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-[-90px] h-52 w-52 rounded-full bg-[#BCE8DB]/28 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-[-90px] h-56 w-56 rounded-full bg-[#FFD8A9]/28 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-6%] top-[-78px] h-[120px] w-[430px] rotate-[6deg] rounded-[50%] bg-[#F47A27]/95" />
      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={300}
        height={300} sizes="190px"
        className="pointer-events-none absolute -bottom-12 -left-12 z-0 h-[150px] w-[150px] -rotate-12 object-contain opacity-45 sm:h-[190px] sm:w-[190px]"
      />
      <Image
        src="/images/senior-care/hero/03_botanical_sprig.webp"
        alt=""
        width={300}
        height={300} sizes="190px"
        className="pointer-events-none absolute -bottom-14 -right-12 z-0 h-[150px] w-[150px] rotate-[168deg] object-contain opacity-45 sm:h-[190px] sm:w-[190px]"
      />

      <div className="relative mx-auto w-full max-w-[1520px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1080px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.16em] text-[#F47A27] sm:text-[11px] lg:text-[12px]">
              Beyond “They’re Just Getting Older”
            </p>
          </div>

          <h2
            id="aging-deserves-title"
            className="mt-2 font-display text-[clamp(1.9rem,6.6vw,3rem)] font-semibold leading-[1.02] tracking-[-.03em] text-[#123F54] sm:text-[clamp(2.15rem,5vw,3.25rem)] lg:text-[clamp(2.35rem,3vw,3.5rem)]"
          >
            Aging Is Natural. Not Every Change Should Be Explained by Age.
          </h2>

          <p className="mx-auto mt-3 max-w-[970px] text-[14.5px] font-medium leading-[1.55] text-[#456A76] sm:text-[13px] lg:text-[14px]">
            Senior pets are remarkably good at adapting. They may continue eating, walking, greeting the family, or following familiar routines even when something has begun to change. That is why the small details matter.
          </p>
          <p className="mx-auto mt-1.5 max-w-[980px] text-[14.5px] font-semibold leading-[1.5] text-[#315E6C] sm:text-[13px] lg:text-[14px]">
            Instead of looking at age alone, senior veterinary care considers how your pet’s <strong>health, comfort, mobility, behavior, nutrition, and daily function</strong> are changing together.
          </p>
        </motion.div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:mt-6 lg:grid-cols-6 lg:gap-3 xl:gap-3.5">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`group flex min-h-[198px] flex-col items-center rounded-[22px] border p-3 text-center shadow-[0_12px_32px_rgba(20,72,83,.07)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(20,72,83,.11)] sm:min-h-[215px] sm:p-4 lg:min-h-[220px] ${item.tone}`}
            >
              <div className={`grid h-[60px] w-[60px] place-items-center rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,.78),0_8px_20px_rgba(19,75,84,.06)] sm:h-[68px] sm:w-[68px] ${item.iconShell}`}>
                <Image
                  src={item.icon}
                  alt=""
                  width={82}
                  height={82}
                  sizes="72px"
                  className="h-[49px] w-[49px] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[55px] sm:w-[55px]"
                />
              </div>

              <h3 className="mt-2.5 font-display text-[17px] font-semibold leading-[1.05] tracking-[-.02em] text-[#123F54] sm:text-[18px] lg:text-[17px] xl:text-[18px]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] font-medium leading-[1.42] text-[#55717A] sm:text-[12.5px] lg:text-[12px] xl:text-[12.5px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-[18px] flex max-w-[1160px] items-center justify-center gap-3 rounded-[20px] border border-[#EADCC9] bg-[#FFF8EC] px-4 py-3 shadow-[0_10px_28px_rgba(35,75,76,.07)] sm:gap-4 sm:px-6 sm:py-3.5"
        >
          <Image
            src="/images/senior-care/aging-deserves/glossy_orange_paw_print_icon.webp"
            alt=""
            width={70}
            height={70} sizes="48px"
            className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <div className="text-left sm:text-center">
            <p className="font-display text-[18px] font-semibold leading-[1.05] tracking-[-.018em] text-[#123F54] sm:text-[21px]">
              Small changes can be easy to live around.
            </p>
            <p className="mt-0.5 text-[14.5px] font-bold leading-[1.35] text-[#315F68] sm:text-[13px]">
              They should not automatically be ignored.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
