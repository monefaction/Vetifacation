"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const benefits = [
  {
    title: "Less Travel Stress",
    text: "No unnecessary car ride, crowded lobby, or unfamiliar examination room when the needed care can be provided safely at home.",
    image: "/images/in-home-diagnostics/why-home/less-travel-stress.webp",
    alt: "Relaxed golden retriever representing less travel stress",
    tone: "bg-[#DDF8FC]",
    accent: "bg-[#D6F1F4]",
  },
  {
    title: "Real-World Observation",
    text: "The veterinarian can observe how your pet moves, rests, interacts, and uses their normal environment.",
    image: "/images/in-home-diagnostics/why-home/real-world-observation.webp",
    alt: "Tabby cat representing observation in the home environment",
    tone: "bg-[#EEF8E8]",
    accent: "bg-[#E6F3DF]",
  },
  {
    title: "Simpler Repeat Monitoring",
    text: "Follow-up testing can be easier for some pets and families when the veterinary team comes to them.",
    image: "/images/in-home-diagnostics/why-home/repeat-monitoring.webp",
    alt: "Veterinary specimen cup representing repeat diagnostic monitoring",
    tone: "bg-[#FFF6E9]",
    accent: "bg-[#FFF0DB]",
  },
  {
    title: "Senior- and Mobility-Friendly",
    text: "Older, weak, anxious, or mobility-limited pets may tolerate appropriate home-based testing better than repeated travel.",
    image: "/images/in-home-diagnostics/why-home/senior-mobility.webp",
    alt: "Senior dog representing mobility-friendly in-home diagnostics",
    tone: "bg-[#DFF7FB]",
    accent: "bg-[#D8F0F4]",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhyDiagnosticsHome() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="why-diagnostics-home-title"
      className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFFCF6] px-3 py-6 sm:px-5 sm:py-7 lg:px-8 lg:py-9"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(84,203,209,.08),transparent_30%),radial-gradient(circle_at_88%_100%,rgba(244,122,39,.045),transparent_28%)]" />

      <div className="relative mx-auto w-full max-w-[1760px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.58, ease }}
          className="mx-auto max-w-[1180px] text-center"
        >
          <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-[11px]">
            Why Bring Diagnostics Home?
          </p>

          <h2
            id="why-diagnostics-home-title"
            className="mx-auto mt-2 max-w-[1040px] font-display text-[clamp(2rem,6.5vw,3.25rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal lg:text-[clamp(2.45rem,2.9vw,3.45rem)]"
          >
            A Familiar Environment Can Make Testing Easier to Navigate.
          </h2>

          <p className="mx-auto mt-3 max-w-[1120px] text-[14.5px] font-medium leading-5 text-vet-body sm:text-[13px] sm:leading-[1.45] lg:text-sm lg:leading-6">
            In-home diagnostics are especially useful when travel is stressful, mobility is limited, or a pet needs repeated monitoring. The benefit is not simply convenience; home also gives the veterinary team real-world context about how the pet moves, rests, eats, and functions day to day.
          </p>
        </motion.header>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-11 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {benefits.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.48, delay: reduceMotion ? 0 : index * 0.065, ease }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className={`${item.tone} group relative flex min-h-[250px] flex-col overflow-hidden rounded-[1.25rem] border border-vet-deepTeal/10 shadow-[0_12px_28px_rgba(18,63,61,.07)] sm:min-h-[286px] lg:min-h-[330px] lg:rounded-[1.45rem]`}
            >
              <div className="relative flex h-[122px] shrink-0 items-end justify-center overflow-hidden px-2 pt-2 sm:h-[150px] sm:px-3 sm:pt-3 lg:h-[182px] lg:px-4 lg:pt-4">
                <div className={`pointer-events-none absolute inset-0 ${item.accent} opacity-40`} />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-white/35 to-transparent" />

                <motion.div
                  animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -3, 0] }}
                  transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4.8 + index * 0.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                  className="relative z-10 h-[108px] w-full max-w-[150px] drop-shadow-[0_10px_16px_rgba(18,63,61,.12)] sm:h-[132px] sm:max-w-[176px] lg:h-[164px] lg:max-w-[210px]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 150px, (max-width: 1023px) 176px, 210px"
                    className="object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.025]"
                  />
                </motion.div>
              </div>

              <div className="relative z-10 flex flex-1 flex-col items-center border-t border-vet-deepTeal/10 bg-white/55 px-2.5 py-3 text-center backdrop-blur-[1px] sm:px-4 sm:py-4 lg:px-5 lg:py-5">
                <h3 className="font-display text-[15px] font-semibold leading-[1.08] text-vet-deepTeal sm:text-[18px] lg:text-[clamp(1.2rem,1.28vw,1.45rem)]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[30ch] text-[13.5px] font-semibold leading-[1.42] text-vet-muted sm:text-[12.5px] sm:leading-[1.45] lg:mt-2.5 lg:text-[13px] lg:leading-[1.48]">
                  {item.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
