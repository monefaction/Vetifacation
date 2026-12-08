"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const privatePoints = [
  "Individual cremation",
  "Individual cremated remains returned to your family",
  "Memorial options such as urns, keepsakes, and paw prints may be available",
  "A clear return pathway for families who want their pet's remains back",
] as const;

const communalPoints = [
  "Communal cremation",
  "Individual cremated remains are not returned",
  "A respectful and dignified aftercare option",
  "May suit families who do not wish to keep individual cremated remains",
] as const;

function PathCard({
  kind,
  title,
  subtitle,
  points,
}: {
  kind: "private" | "communal";
  title: string;
  subtitle: string;
  points: readonly string[];
}) {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const isPrivate = kind === "private";

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: isPrivate ? 0.12 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className={`group relative overflow-hidden rounded-[1.7rem] border p-5 shadow-[0_20px_48px_rgba(28,72,72,.09)] sm:p-7 lg:min-h-[440px] lg:rounded-[2rem] lg:p-8 xl:min-h-[465px] ${
        isPrivate
          ? "border-[#CFE8E1] bg-[linear-gradient(145deg,#E9F8F2_0%,#F6FCF9_100%)]"
          : "border-[#F7DCC7] bg-[linear-gradient(145deg,#FFF2E7_0%,#FFF9F3_100%)]"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute -right-12 -top-16 h-44 w-44 rounded-full blur-xl md:blur-3xl ${
          isPrivate ? "bg-[#A6DED1]/28" : "bg-[#F7B985]/25"
        }`}
      />

      <motion.div
        animate={
          reduceMotion || reduceMobileMotion
            ? undefined
            : { y: [0, -5, 0], rotate: isPrivate ? [0, -1.5, 0] : [0, 1.5, 0] }
        }
        transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
        className="relative mx-auto h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
      >
        <Image
          src={
            isPrivate
              ? "/images/cremation-aftercare/paths/private-house.webp"
              : "/images/cremation-aftercare/paths/communal-family.webp"
          }
          alt=""
          fill
          sizes="112px"
          className="object-contain"
        />
      </motion.div>

      <div className="relative z-10 mt-2 text-center">
        <h3
          className={`font-display text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold leading-[.98] tracking-[-.025em] ${
            isPrivate ? "text-vet-deepTeal" : "text-[#E86825]"
          }`}
        >
          {title}
        </h3>
        <p className="mx-auto mt-2 max-w-[33ch] text-[14.5px] font-semibold leading-[1.45] text-vet-body sm:text-sm lg:text-[15px]">
          {subtitle}
        </p>
      </div>

      <ul className="relative z-10 mx-auto mt-5 grid max-w-[520px] gap-3 sm:mt-6 lg:gap-3.5">
        {points.map((point, index) => (
          <motion.li
            key={point}
            initial={reduceMotion ? false : { opacity: 0, x: isPrivate ? -14 : 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.24 + index * 0.06 }}
            className="flex items-start gap-3 text-[14.5px] font-semibold leading-[1.42] text-[#315F62] sm:text-sm"
          >
            <span
              className={`mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${
                isPrivate ? "bg-[#078A87]" : "bg-[#F47A27]"
              }`}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>{point}</span>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function AftercareOptions() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="private-or-communal"
      aria-labelledby="private-or-communal-title"
      className="relative isolate overflow-hidden bg-[#FFFBF3] py-6 sm:py-8 lg:py-16 xl:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-vet-deepTeal/10" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#DFF6F4]/50 blur-xl md:blur-3xl" />

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, x: -30, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-8 -left-8 z-0 hidden w-[240px] lg:block xl:w-[300px]"
      >
        <Image
          src="/images/cremation-aftercare/paths/left-botanical.webp"
          alt=""
          width={1254}
          height={1254}
          sizes="300px"
          className="h-auto w-full object-contain"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, x: 30, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-8 -right-7 z-0 hidden w-[235px] lg:block xl:w-[295px]"
      >
        <Image
          src="/images/cremation-aftercare/paths/right-botanical.webp"
          alt=""
          width={1254}
          height={1254}
          sizes="295px"
          className="h-auto w-full object-contain"
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1120px] text-center"
        >
          <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-xs">
            Private or Communal Cremation
          </p>
          <h2
            id="private-or-communal-title"
            className="mx-auto mt-2 max-w-[21ch] font-display text-[clamp(2.55rem,7.5vw,4.8rem)] font-semibold leading-[.95] tracking-[-.035em] text-vet-deepTeal sm:text-[clamp(3.2rem,5.4vw,5rem)]"
          >
            Two Aftercare Paths. One Important Difference.
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] text-[15.5px] font-semibold leading-6 text-vet-body sm:text-base sm:leading-7">
            The most important distinction is whether you want your pet&apos;s individual cremated remains returned to your family.
          </p>
        </motion.header>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.58, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 w-[230px] sm:w-[270px] lg:mt-7 lg:w-[290px]"
        >
          <Image
            src="/images/cremation-aftercare/paths/your-pet.webp"
            alt="Your pet"
            width={2048}
            height={682}
            sizes="290px"
            className="h-auto w-full object-contain"
          />
        </motion.div>

        {/* Desktop branching connector. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scaleX: 0.5 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2 hidden w-full max-w-[860px] origin-center lg:block"
        >
          <Image
            src="/images/cremation-aftercare/paths/choose-path.webp"
            alt="Choose a path"
            width={2048}
            height={682}
            sizes="860px"
            className="h-auto w-full object-contain"
          />
        </motion.div>

        {/* Mobile vertical selector avoids squeezed horizontal connector. */}
        <div className="relative mx-auto mt-3 flex w-full max-w-[300px] flex-col items-center lg:hidden">
          <motion.span
            initial={reduceMotion ? false : { height: 0 }}
            whileInView={reduceMotion ? undefined : { height: 28 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: 0.14 }}
            className="w-px bg-vet-richTeal"
          />
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="rounded-full border border-[#B9DDE6] bg-[#CDEAF7] px-8 py-2.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-vet-deepTeal shadow-[0_8px_20px_rgba(43,100,113,.08)] sm:text-xs"
          >
            Choose a Path
          </motion.div>
          <motion.span
            initial={reduceMotion ? false : { height: 0 }}
            whileInView={reduceMotion ? undefined : { height: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: 0.25 }}
            className="w-px bg-vet-richTeal"
          />
        </div>

        <div className="relative mx-auto mt-2 grid max-w-[1180px] gap-3 sm:gap-4 lg:-mt-8 lg:grid-cols-2 lg:gap-7 xl:gap-9">
          <PathCard
            kind="private"
            title="Private Cremation"
            subtitle="Your pet is individually cremated."
            points={privatePoints}
          />
          <PathCard
            kind="communal"
            title="Communal Cremation"
            subtitle="Your pet is cremated communally with other pets."
            points={communalPoints}
          />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24, rotate: -4 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 w-[165px] sm:w-[195px] lg:absolute lg:right-8 lg:top-[245px] lg:mt-0 lg:w-[190px] xl:right-2 xl:w-[220px]"
        >
          <Image
            src="/images/cremation-aftercare/paths/different-paths.webp"
            alt="Different Paths. Same Love."
            width={1254}
            height={1254}
            sizes="220px"
            className="h-auto w-full object-contain"
          />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.34 }}
          className="mx-auto mt-5 max-w-[980px] rounded-[1.35rem] lg:mt-8 border border-vet-deepTeal/10 bg-white/72 px-5 py-4 text-center shadow-[0_12px_28px_rgba(24,72,72,.06)] backdrop-blur-[2px] sm:px-7 sm:py-5"
        >
          <p className="text-[13px] font-semibold leading-5 text-vet-body sm:text-sm sm:leading-6">
            Once communal cremation has been completed, individual cremated remains cannot later be separated and returned. If receiving your pet&apos;s individual remains matters to you, ask before the arrangement is finalized.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
