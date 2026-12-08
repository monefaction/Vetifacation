"use client";

import ViewportImage from "@/components/media/ViewportImage";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const pathways = [
  {
    number: "01",
    title: "Blood & Laboratory Testing",
    image: "/images/in-home-diagnostics/pathways/blood_collection_tubes.webp",
    alt: "Veterinary blood collection tubes",
    tone: "bg-[#E3F8FD]",
    border: "border-[#B9E7EE]",
    bullets: [
      "CBC and chemistry panels",
      "Kidney / liver values",
      "Thyroid testing when indicated",
      "Heartworm screening when appropriate",
      "Other veterinarian-directed blood tests",
    ],
    purpose:
      "Evaluate internal health, investigate symptoms, and monitor selected conditions.",
  },
  {
    number: "02",
    title: "Routine Samples & Screening",
    image: "/images/in-home-diagnostics/pathways/urine_specimen_cup.webp",
    alt: "Veterinary urine specimen cup",
    tone: "bg-[#EEF8E8]",
    border: "border-[#CEE7C7]",
    bullets: [
      "Urinalysis",
      "Fecal testing / selected fecal PCR",
      "Ear swabs or cytology where appropriate",
      "Basic skin sampling",
    ],
    purpose:
      "Investigate urinary, gastrointestinal, parasite, ear, skin, and general-health concerns.",
  },
  {
    number: "03",
    title: "Chronic & Follow-Up Monitoring",
    image: "/images/in-home-diagnostics/pathways/stethoscope.webp",
    alt: "Stethoscope representing chronic and follow-up monitoring",
    tone: "bg-[#E3F8FD]",
    border: "border-[#B9E7EE]",
    bullets: [
      "Kidney disease",
      "Diabetes",
      "Thyroid disease",
      "Selected heart / respiratory monitoring",
      "Medication and senior-health follow-up",
    ],
    purpose:
      "Understand trends and help guide changes in an ongoing care plan.",
  },
];

const desktopPathways = [
  {
    number: "01",
    title: "Blood & Laboratory Testing",
    image: "/images/in-home-diagnostics/pathways-reference/05_blood_collection_tubes.webp",
    alt: "Blood collection tubes",
    tone: "bg-[#EAF9FC]",
    border: "border-[#C4E8EF]",
    accent: "#148AB6",
    bullets: [
      "Complete blood count (CBC)",
      "Blood chemistry",
      "Organ function testing",
      "Disease screening",
    ],
    purpose: "Evaluate internal organ function and look for early changes.",
    imageClass:
      "-right-[3%] -top-[18%] w-[55%] max-w-[245px] 2xl:max-w-[270px]",
  },
  {
    number: "02",
    title: "Routine Samples & Screening",
    image: "/images/in-home-diagnostics/pathways-reference/06_urine_sample_cup.webp",
    alt: "Urine specimen cup",
    tone: "bg-[#FFF7E9]",
    border: "border-[#F3DFC1]",
    accent: "#F47A27",
    bullets: [
      "Urinalysis",
      "Fecal & parasite testing",
      "Skin, ear and other samples",
      "Wellness screening",
    ],
    purpose: "Identify infection, inflammation and other common concerns.",
    imageClass:
      "-right-[6%] -top-[19%] w-[56%] max-w-[238px] 2xl:max-w-[260px]",
  },
  {
    number: "03",
    title: "Chronic & Follow-Up Monitoring",
    image: "/images/in-home-diagnostics/pathways-reference/07_stethoscope.webp",
    alt: "Stethoscope",
    tone: "bg-[#EFF8E7]",
    border: "border-[#D5E8C6]",
    accent: "#629B38",
    bullets: [
      "Monitor known conditions",
      "Track response to treatment",
      "Trend changes over time",
      "Adjust care as needed",
    ],
    purpose: "Support long-term health and better decision making.",
    imageClass:
      "-right-[8%] -top-[22%] w-[60%] max-w-[260px] 2xl:max-w-[286px]",
  },
];


const mobileReferencePathways = [
  {
    ...desktopPathways[0],
    image: "/images/in-home-diagnostics/pathways-mobile-reference/blood_collection_tubes.webp",
  },
  {
    ...desktopPathways[1],
    image: "/images/in-home-diagnostics/pathways-mobile-reference/urine_specimen_cup.webp",
  },
  {
    ...desktopPathways[2],
    image: "/images/in-home-diagnostics/pathways-mobile-reference/stethoscope.webp",
  },
];

function PathwayCard({
  pathway,
  index,
  reduceMotion,
}: {
  pathway: (typeof pathways)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  const reduceMobileMotion = useMobileAnimationReduction();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.52,
        delay: reduceMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className={`${pathway.tone} ${pathway.border} group relative flex h-full min-h-[255px] flex-col overflow-hidden rounded-[1.35rem] border px-4 pb-4 pt-4 shadow-[0_12px_30px_rgba(16,73,78,.07)] sm:px-5 sm:pb-4 lg:min-h-[320px] lg:pb-5 xl:min-h-[305px]`}
    >
      <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-white/[.45] blur-lg md:blur-2xl" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vet-deepTeal text-[14px] font-extrabold text-white shadow-[0_7px_18px_rgba(0,75,85,.16)]">
          {pathway.number}
        </div>

        <motion.div
          animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 4.8 + index * 0.45,
                  repeat: reduceMobileMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative h-[98px] w-[98px] shrink-0 sm:h-[108px] sm:w-[108px] lg:h-[104px] lg:w-[104px]"
        >
          <ViewportImage
            media="(min-width: 640px) and (max-width: 1279px)"
            src={pathway.image}
            alt={pathway.alt}
            fill
            sizes="104px"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </motion.div>
      </div>

      <h3 className="relative -mt-2 max-w-[13ch] font-display text-[1.45rem] font-semibold leading-[1.02] text-vet-deepTeal sm:text-[1.55rem] lg:text-[clamp(1.45rem,1.55vw,1.8rem)]">
        {pathway.title}
      </h3>

      <ul className="relative mt-3 space-y-1.5">
        {pathway.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2 text-[13.5px] font-semibold leading-[1.35] text-vet-body sm:text-[13px] lg:text-[12.5px] xl:text-[13px]"
          >
            <span
              aria-hidden="true"
              className="mt-[.43em] h-1.5 w-1.5 shrink-0 rounded-full bg-vet-richTeal"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-4">
        <div className="h-px w-full bg-vet-deepTeal/[.12]" />
        <p className="mt-3 text-[13.5px] font-semibold leading-[1.4] text-vet-muted sm:text-[12.5px] lg:text-[12.5px] xl:text-[13px]">
          <strong className="font-extrabold text-vet-deepTeal">Purpose:</strong>{" "}
          {pathway.purpose}
        </p>
      </div>
    </motion.article>
  );
}

function DesktopReferenceCard({
  pathway,
  index,
  reduceMotion,
}: {
  pathway: (typeof desktopPathways)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  const reduceMobileMotion = useMobileAnimationReduction();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className={`${pathway.tone} ${pathway.border} group relative flex min-h-[322px] flex-col overflow-visible rounded-[28px] border px-[22px] pb-[18px] pt-[18px] shadow-[0_16px_35px_rgba(13,71,78,.09)] 2xl:min-h-[338px] 2xl:px-[26px]`}
    >
      <div
        className="relative z-10 grid h-12 w-12 place-items-center rounded-full text-[17px] font-extrabold text-white shadow-[0_7px_18px_rgba(0,75,85,.15)] 2xl:h-[52px] 2xl:w-[52px] 2xl:text-[18px]"
        style={{ backgroundColor: pathway.accent }}
      >
        {pathway.number}
      </div>

      <motion.div
        animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 5.2 + index * 0.35, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }
        }
        className={`pointer-events-none absolute z-20 aspect-[.8] ${pathway.imageClass}`}
      >
        <ViewportImage
          media="(min-width: 1280px)"
          src={pathway.image}
          alt={pathway.alt}
          fill
          sizes="280px"
          className="object-contain drop-shadow-[0_12px_14px_rgba(15,63,66,.15)]"
        />
      </motion.div>

      <h3 className="relative z-10 mt-3 max-w-[57%] font-display text-[clamp(1.45rem,1.65vw,1.9rem)] font-semibold leading-[.98] tracking-[-.015em] text-vet-deepTeal">
        {pathway.title}
      </h3>

      <ul className="relative z-10 mt-3 space-y-1.5 pr-[3%]">
        {pathway.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-[clamp(.72rem,.78vw,.9rem)] font-semibold leading-[1.25] text-[#335B61]"
          >
            <span
              aria-hidden="true"
              className="mt-[.08em] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-[12px] font-black leading-none text-white"
              style={{ backgroundColor: pathway.accent }}
            >
              ✓
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-auto pt-3">
        <div className="h-px w-full bg-vet-deepTeal/[.15]" />
        <p className="mt-2.5 flex gap-2 text-[clamp(.68rem,.72vw,.84rem)] font-semibold leading-[1.28] text-[#45686D]">
          <span
            aria-hidden="true"
            className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 text-[13px] font-black"
            style={{ borderColor: pathway.accent, color: pathway.accent }}
          >
            ≡
          </span>
          <span>
            <strong className="font-extrabold text-vet-deepTeal">Purpose:</strong>{" "}
            {pathway.purpose}
          </span>
        </p>
      </div>
    </motion.article>
  );
}


function MobileReferenceCard({
  pathway,
  index,
  reduceMotion,
}: {
  pathway: (typeof mobileReferencePathways)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  const reduceMobileMotion = useMobileAnimationReduction();
  const imageClass = [
    "right-[-8px] top-[14px] w-[46%]",
    "right-[-10px] top-[2px] w-[47%]",
    "right-[-14px] top-[5px] w-[49%]",
  ][index];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`${pathway.tone} ${pathway.border} relative min-h-[258px] overflow-visible rounded-[24px] border px-4 pb-4 pt-4 shadow-[0_14px_32px_rgba(15,78,85,.10)]`}
    >
      <div
        className="relative z-20 grid h-[58px] w-[58px] place-items-center rounded-full text-[20px] font-extrabold text-white shadow-[0_7px_18px_rgba(0,75,85,.16)]"
        style={{ backgroundColor: pathway.accent }}
      >
        {pathway.number}
      </div>

      <motion.div
        animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 5.1 + index * 0.35, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }
        }
        className={`pointer-events-none absolute z-10 aspect-square ${imageClass}`}
      >
        <ViewportImage
          media="(max-width: 639px)"
          src={pathway.image}
          alt={pathway.alt}
          fill
          sizes="46vw"
          className="object-contain drop-shadow-[0_12px_16px_rgba(15,63,66,.16)]"
        />
      </motion.div>

      <h3 className="relative z-20 mt-2 max-w-[58%] font-display text-[1.58rem] font-semibold leading-[.98] tracking-[-.02em] text-vet-deepTeal">
        {pathway.title}
      </h3>

      <ul className="relative z-20 mt-3 max-w-[61%] space-y-1.5">
        {pathway.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2 text-[15px] font-semibold leading-[1.2] text-[#315B62]"
          >
            <span
              aria-hidden="true"
              className="mt-[1px] grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full text-[12px] font-black leading-none text-white"
              style={{ backgroundColor: pathway.accent }}
            >
              ✓
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="relative z-20 mt-4 rounded-[16px] border border-white/80 bg-white/[.55] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,.8)]">
        <p className="flex items-start gap-2 text-[14.5px] font-semibold leading-[1.3] text-[#47696F]">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-md border-2 text-[14px] font-black"
            style={{ borderColor: pathway.accent, color: pathway.accent }}
          >
            ≡
          </span>
          <span>
            <strong className="font-extrabold text-vet-deepTeal">Purpose:</strong>{" "}
            {pathway.purpose}
          </span>
        </p>
      </div>
    </motion.article>
  );
}

export default function DiagnosticPathways() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-label="Three diagnostic pathways"
      className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFFCF6] px-3 py-5 sm:px-5 sm:py-6 xl:px-5 xl:py-7 2xl:px-7 2xl:py-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(84,203,209,.07),transparent_34%),radial-gradient(circle_at_50%_100%,rgba(244,122,39,.035),transparent_32%)]" />

      <div className="relative mx-auto w-full max-w-[1740px]">
        {/* Mobile reference header */}
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[520px] text-center sm:hidden"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-vet-deepTeal/30" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-[#486A70]">
              Three Diagnostic Pathways
            </p>
            <span className="h-px w-12 bg-vet-deepTeal/30" />
          </div>
          <h2
            id="diagnostic-pathways-title-mobile"
            className="mx-auto mt-2 max-w-[12ch] font-display text-[clamp(2.2rem,11vw,3.15rem)] font-semibold leading-[.91] tracking-[-.035em] text-vet-deepTeal"
          >
            We Bring <span className="text-vet-orange">Answers</span> to Your Doorstep
          </h2>
          <p className="mx-auto mt-3 max-w-[30ch] text-[16px] font-medium leading-[1.18] text-[#789095]">
            Comprehensive testing at home for a clearer picture of your pet&apos;s health.
          </p>
        </motion.header>

        {/* Tablet header remains unchanged. */}
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto hidden max-w-[1080px] text-center sm:block xl:hidden"
        >
          <p className="font-subheading text-[11px] font-extrabold uppercase tracking-[.24em] text-vet-orange">
            In-Home Diagnostic Pathways
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.3rem,6vw,3.2rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal">
            Three Diagnostic Pathways We Can Bring Into the Home
          </h2>
        </motion.header>

        {/* Desktop reference recreation */}
        <div className="hidden xl:block">
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[1180px] text-center"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-vet-deepTeal/[.35]" />
              <p className="font-subheading text-[11px] font-extrabold uppercase tracking-[.25em] text-[#486A70] 2xl:text-[12px]">
                Three Diagnostic Pathways
              </p>
              <span className="h-px w-12 bg-vet-deepTeal/[.35]" />
            </div>
            <h2
              id="diagnostic-pathways-title-desktop"
              className="mt-1.5 font-display text-[clamp(2.2rem,2.8vw,3.15rem)] font-semibold leading-[.95] tracking-[-.025em] text-vet-deepTeal"
            >
              We Bring <span className="text-vet-orange">Answers</span> to Your Doorstep
            </h2>
            <p className="mt-2 text-[clamp(.85rem,1vw,1rem)] font-medium leading-[1.3] text-[#789095]">
              Comprehensive testing at home for a clearer picture of your pet&apos;s health.
            </p>
          </motion.header>

          <div className="relative mt-8 grid grid-cols-[1.04fr_.72fr_1.04fr_1.04fr] items-stretch gap-[14px] 2xl:gap-[18px]">
            <div className="relative z-20">
              <DesktopReferenceCard pathway={desktopPathways[0]} index={0} reduceMotion={reduceMotion} />
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex min-h-[322px] items-center justify-center 2xl:min-h-[338px]"
            >
              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 5.5, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }
                }
                className="relative aspect-square w-[94%] max-w-[330px] 2xl:max-w-[350px]"
              >
                <ViewportImage
                  media="(min-width: 1280px)"
                  src="/images/in-home-diagnostics/pathways-reference/02_vetifaction_at_home_diagnostics_badge.webp"
                  alt="Vetifaction At-Home Diagnostics"
                  fill
                  sizes="350px"
                  className="object-contain drop-shadow-[0_14px_24px_rgba(0,86,94,.13)]"
                />
              </motion.div>
            </motion.div>

            <div className="relative z-20">
              <DesktopReferenceCard pathway={desktopPathways[1]} index={1} reduceMotion={reduceMotion} />
            </div>
            <div className="relative z-20">
              <DesktopReferenceCard pathway={desktopPathways[2]} index={2} reduceMotion={reduceMotion} />
            </div>

            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="pointer-events-none absolute left-[21%] top-[-48px] z-30 h-[120px] w-[46%] 2xl:left-[21.5%] 2xl:top-[-56px] 2xl:h-[132px]"
            >
              <ViewportImage
                media="(min-width: 1280px)"
                src="/images/in-home-diagnostics/pathways-reference/08_orange_curved_arrows.webp"
                alt=""
                fill
                sizes="800px"
                className="object-contain"
              />
            </motion.div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-5">
            <span className="h-px w-[15%] max-w-[250px] bg-vet-deepTeal/25" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.34em] text-[#52747A] 2xl:text-[11px]">
              Care. Comfort. Compassion. <span className="text-vet-orange">Unleashed.</span>
            </p>
            <span className="h-px w-[15%] max-w-[250px] bg-vet-deepTeal/25" />
          </div>
        </div>

        {/* Mobile reference recreation */}
        <div className="mt-5 sm:hidden">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-[68vw] max-w-[285px]"
          >
            <ViewportImage
              media="(max-width: 639px)"
              src="/images/in-home-diagnostics/pathways-mobile-reference/vetifaction_badge.webp"
              alt="Vetifaction At-Home Diagnostics"
              fill
              sizes="285px"
              className="object-contain drop-shadow-[0_14px_22px_rgba(0,86,94,.14)]"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: -5 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative mx-auto -mt-3 h-[74px] w-[88%] max-w-[370px]"
          >
            <ViewportImage
              media="(max-width: 639px)"
              src="/images/in-home-diagnostics/pathways-mobile-reference/curved_arrows.webp"
              alt=""
              fill
              sizes="370px"
              className="object-contain"
            />
          </motion.div>

          <div className="mt-1 space-y-4">
            {mobileReferencePathways.map((pathway, index) => (
              <MobileReferenceCard
                key={pathway.number}
                pathway={pathway}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 px-2">
            <span className="h-px flex-1 bg-vet-deepTeal/25" />
            <p className="whitespace-nowrap font-subheading text-[8px] font-extrabold uppercase tracking-[.26em] text-[#52747A]">
              Care. Comfort. Compassion. <span className="text-vet-orange">Unleashed.</span>
            </p>
            <span className="h-px flex-1 bg-vet-deepTeal/25" />
          </div>
        </div>

        {/* Tablet layout remains as previously approved. */}
        <div className="mt-4 hidden sm:block xl:hidden">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.93 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square sm:w-[245px] md:w-[270px]"
          >
            <ViewportImage
              media="(min-width: 640px) and (max-width: 1279px)"
              src="/images/in-home-diagnostics/pathways/vetifaction_diagnostics_badge_with_arrows.webp"
              alt="Vetifaction In-Home Diagnostics central pathway node"
              fill
              sizes="270px"
              className="object-contain"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto h-5 w-[2px] origin-top bg-vet-orange/70"
          />

          <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {pathways.map((pathway, index) => (
              <div
                key={pathway.number}
                className={index === 2 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.375rem)] md:w-[calc(50%-0.5rem)]" : ""}
              >
                <PathwayCard
                  pathway={pathway}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
