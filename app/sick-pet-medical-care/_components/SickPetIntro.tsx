"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const ASSET = "/images/sick-pet-medical-care/changes-worth-checking-v2";

const concerns = [
  {
    title: "Appetite & Digestion",
    description:
      "Not eating normally, vomiting, diarrhea, stool changes, or digestive discomfort.",
    icon: "stomach.webp",
    tint: "from-[#FFF9EC] to-[#FFF2D9]",
    ring: "bg-[#FFF2D8]",
  },
  {
    title: "Energy & Behavior",
    description:
      "Lethargy, hiding, restlessness, sleeping differently, or simply acting unlike themselves.",
    icon: "paw-blue.webp",
    tint: "from-[#F4FBFF] to-[#EAF7FF]",
    ring: "bg-[#E4F6FF]",
  },
  {
    title: "Drinking & Urination",
    description:
      "Drinking more or less, urinating more frequently, accidents, straining, or changes in urinary habits.",
    icon: "droplet.webp",
    tint: "from-[#F2FFF9] to-[#E9FAF1]",
    ring: "bg-[#E4FAF0]",
  },
  {
    title: "Skin & Ears",
    description:
      "Itching, redness, odor, discharge, scratching, excessive licking, or skin irritation.",
    icon: "ear.webp",
    tint: "from-[#FFF8F3] to-[#FFF0E8]",
    ring: "bg-[#FFF0E8]",
  },
  {
    title: "Movement & Comfort",
    description:
      "Limping, stiffness, difficulty getting up, reduced activity, or signs of pain.",
    icon: "bone.webp",
    tint: "from-[#F4FBFF] to-[#EAF7FF]",
    ring: "bg-[#E5F5FF]",
  },
  {
    title: "Coughing & Other Changes",
    description:
      "Coughing, sneezing, eye changes, new lumps, mild respiratory symptoms, or another new concern.",
    icon: "lungs.webp",
    tint: "from-[#F4FFF8] to-[#EAF9EF]",
    ring: "bg-[#E7F9EE]",
  },
] as const;

export default function SickPetIntro() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="sick-pet-changes-title"
      className="relative isolate overflow-hidden border-b border-[#0C5360]/10 bg-[#EDF9FC] px-3 py-6 sm:px-5 sm:py-7 md:px-7 lg:px-8 lg:py-7 xl:px-10"
    >
      <Image
        src={`${ASSET}/background.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-white/20" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1540px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1320px]"
        >
          <div className="flex items-center gap-2.5 text-[#F15F2A] sm:gap-3">
            <span className="h-px w-7 bg-current sm:w-9" aria-hidden="true" />
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.14em] sm:text-[10px] lg:text-[11px]">
              You Know Your Pet&apos;s Normal
            </p>
          </div>

          <div className="mt-1.5 text-center sm:mt-2">
            <h2
              id="sick-pet-changes-title"
              className="mx-auto max-w-[1040px] font-display text-[clamp(1.85rem,6vw,2.8rem)] font-semibold leading-[.98] tracking-[-.027em] text-[#153F58] sm:text-[clamp(2.1rem,4.8vw,3.15rem)] lg:text-[clamp(2.35rem,2.75vw,3.25rem)]"
            >
              Changes From Normal Are Worth Paying Attention To.
            </h2>
            <p className="mx-auto mt-2.5 max-w-[1040px] text-[14.5px] font-medium leading-[1.45] text-[#486F7D] sm:text-[13px] md:text-[13.5px] lg:text-[14px]">
              A sick-pet visit may be appropriate when a new symptom appears, an existing problem becomes worse,
              <span className="hidden sm:inline"> </span>
              <span className="sm:block">or your pet simply seems different from usual.</span>
            </p>
          </div>
        </motion.header>

        <div className="mt-4 grid grid-cols-1 gap-2 min-[390px]:grid-cols-2 sm:mt-5 sm:gap-2.5 md:grid-cols-3 md:gap-3 xl:grid-cols-6 xl:gap-3">
          {concerns.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.42,
                delay: reduceMotion ? 0 : index * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`group relative flex min-h-[190px] min-w-0 flex-col items-center rounded-[17px] border border-white/80 bg-gradient-to-b ${item.tint} px-2.5 pb-3 pt-3 text-center shadow-[0_9px_22px_rgba(32,79,91,.07)] sm:min-h-[214px] sm:rounded-[19px] sm:px-3 sm:pb-3.5 sm:pt-3.5 lg:min-h-[220px] lg:px-3 lg:pt-3.5 xl:min-h-[242px] xl:px-3`}
            >
              <div className={`flex h-[62px] w-[62px] items-center justify-center rounded-full ${item.ring} shadow-[inset_0_0_0_1px_rgba(255,255,255,.86),0_7px_18px_rgba(20,86,92,.06)] sm:h-[68px] sm:w-[68px] lg:h-[70px] lg:w-[70px]`}>
                <motion.div
                  animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -2, 0] }}
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 4.3 + index * 0.18,
                          repeat: reduceMobileMotion ? 0 : Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className="relative h-[46px] w-[46px] sm:h-[50px] sm:w-[50px] lg:h-[52px] lg:w-[52px]"
                >
                  <Image
                    src={`${ASSET}/${item.icon}`}
                    alt=""
                    fill
                    sizes="54px"
                    className="object-contain drop-shadow-[0_5px_7px_rgba(19,80,95,.08)]"
                  />
                </motion.div>
              </div>

              <h3 className="mx-auto mt-2.5 max-w-[190px] font-display text-[16px] font-semibold leading-[.96] tracking-[-.02em] text-[#153F58] sm:text-[17px] lg:text-[18px] xl:text-[19px]">
                {item.title}
              </h3>

              <p className="mx-auto mt-2 max-w-[205px] text-[13.5px] font-medium leading-[1.31] text-[#4A6E7A] sm:text-[12px] lg:text-[12.5px] xl:text-[12px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-3.5 flex max-w-[1080px] items-center justify-center gap-2.5 rounded-[16px] border border-[#F3DFC1]/80 bg-[#FFF5E5]/95 px-3.5 py-2.5 shadow-[0_8px_20px_rgba(99,78,42,.06)] sm:mt-4 sm:gap-3 sm:px-5 lg:mt-4"
        >
          <div className="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9">
            <Image
              src="/images/sick-pet-medical-care/hero/paw.webp"
              alt=""
              fill
              sizes="36px"
              className="object-contain"
            />
          </div>
          <p className="font-display text-center text-[15px] font-semibold leading-[1.05] tracking-[-.012em] text-[#153F58] sm:text-[19px] lg:text-[21px]">
            You do not need to know the diagnosis before asking for help.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
