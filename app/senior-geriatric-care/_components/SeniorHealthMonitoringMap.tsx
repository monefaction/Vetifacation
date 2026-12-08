"use client";

import {
  Activity,
  Bone,
  Droplets,
  HeartPulse,
  PawPrint,
  TestTube2,
  Waves,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type NodeItem = {
  id: string;
  title: string;
  monitor: string;
  why: string;
  accent: string;
  soft: string;
  Icon: typeof Activity;
};

const nodes: NodeItem[] = [
  {
    id: "01",
    title: "Kidney Health",
    monitor: "Veterinarian-selected blood values and urinalysis.",
    why: "Kidney-related changes can develop gradually. Monitoring can help identify trends and guide hydration, nutrition, medication, and follow-up discussions.",
    accent: "#F47A27",
    soft: "#FFF1E6",
    Icon: Droplets,
  },
  {
    id: "02",
    title: "Diabetes & Blood Sugar",
    monitor: "Glucose-related testing and fructosamine when indicated.",
    why: "Helps the veterinarian evaluate diabetic control and whether the current management plan still fits the patient.",
    accent: "#D8A62A",
    soft: "#FFF7DF",
    Icon: TestTube2,
  },
  {
    id: "03",
    title: "Arthritis & Chronic Pain",
    monitor: "Mobility, comfort, joint examination, and daily function.",
    why: "Home observation shows how the pet actually rises, walks, rests, turns, and moves through everyday spaces.",
    accent: "#78AD51",
    soft: "#EEF8E9",
    Icon: Bone,
  },
  {
    id: "04",
    title: "Heart & Breathing Changes",
    monitor: "Physical assessment, resting respiratory patterns, and selected cardiac monitoring when appropriate.",
    why: "Changes may help identify when additional veterinary reassessment or hospital-based diagnostics are needed.",
    accent: "#2BA0B5",
    soft: "#EAF8FB",
    Icon: HeartPulse,
  },
  {
    id: "05",
    title: "Thyroid & Endocrine Health",
    monitor: "Veterinarian-directed thyroid and hormonal testing.",
    why: "Testing may help evaluate endocrine disease and response to treatment.",
    accent: "#3886C2",
    soft: "#EDF6FD",
    Icon: Activity,
  },
  {
    id: "06",
    title: "Urinary & Metabolic Health",
    monitor: "Urinalysis and appropriate laboratory screening.",
    why: "Urinary and metabolic changes may initially be subtle and not obvious from behavior alone.",
    accent: "#E66E4A",
    soft: "#FFF1EC",
    Icon: Waves,
  },
];

function MonitorCard({ item, index, className = "" }: { item: NodeItem; index: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  const Icon = item.Icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      className={`relative z-10 rounded-[30px] border px-4 py-3.5 shadow-[0_12px_30px_rgba(29,79,85,.09)] sm:px-5 sm:py-4 ${className}`}
      style={{ backgroundColor: item.soft, borderColor: `${item.accent}33` }}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div
          className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full border-4 border-white shadow-[0_8px_20px_rgba(24,76,82,.08)] sm:h-[70px] sm:w-[70px]"
          style={{ backgroundColor: `${item.accent}14` }}
        >
          <Icon size={31} strokeWidth={2.35} style={{ color: item.accent }} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="font-subheading text-[9px] font-extrabold tracking-[.15em]" style={{ color: item.accent }}>
              {item.id}
            </span>
            <span className="h-px w-7 opacity-70" style={{ backgroundColor: item.accent }} aria-hidden="true" />
          </div>
          <h3 className="font-display text-[18px] font-semibold leading-[1.02] tracking-[-.025em] text-[#123F54] sm:text-[20px] lg:text-[20px] xl:text-[22px]">
            {item.title}
          </h3>
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5 pl-0 sm:pl-[86px] lg:pl-0 xl:pl-[86px]">
        <p className="text-[14.5px] font-medium leading-[1.4] text-[#456773] sm:text-[13px] lg:text-[13px] xl:text-[13px]">
          <span className="font-extrabold text-[#123F54]">We may monitor: </span>
          {item.monitor}
        </p>
        <p className="text-[13.5px] font-medium leading-[1.4] text-[#607B84] sm:text-[12.5px] lg:text-[12.5px] xl:text-[13px]">
          <span className="font-bold text-[#315F68]">Why it matters: </span>
          {item.why}
        </p>
      </div>
    </motion.article>
  );
}

function SeniorPetHub() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mx-auto flex h-[220px] w-[220px] flex-col items-center justify-center rounded-full border-[9px] border-[#F4E8D7] bg-[#FFFCF7] text-center shadow-[0_18px_45px_rgba(30,77,84,.12)] sm:h-[240px] sm:w-[240px] lg:h-[230px] lg:w-[230px] xl:h-[252px] xl:w-[252px]"
    >
      <div className="grid h-[62px] w-[62px] place-items-center rounded-full bg-[#FFF0E2] ring-1 ring-[#F47A27]/20 sm:h-[68px] sm:w-[68px]">
        <PawPrint size={34} strokeWidth={2.3} className="text-[#F47A27]" aria-hidden="true" />
      </div>
      <p className="mt-3 font-display text-[27px] font-semibold leading-[.92] tracking-[-.035em] text-[#123F54] sm:text-[30px]">
        YOUR<br />SENIOR PET
      </p>
      <p className="mt-3 max-w-[172px] text-[12.5px] font-bold leading-[1.45] text-[#58747D] sm:text-[12px]">
        Health • Comfort • Function<br />• Quality of Life
      </p>
    </motion.div>
  );
}

export default function SeniorHealthMonitoringMap() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="senior-monitoring-title"
      className="relative isolate overflow-hidden border-b border-[#174F58]/10 bg-[linear-gradient(180deg,#F7FCFC_0%,#EEF9FB_54%,#FAFCF7_100%)] px-3 py-7 sm:px-5 sm:py-8 lg:px-8 lg:py-9"
    >
      <div className="relative mx-auto w-full max-w-[1420px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[920px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.17em] text-[#F47A27] sm:text-[11px] lg:text-[12px]">
              Senior Health at a Glance
            </p>
            <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
          </div>
          <h2
            id="senior-monitoring-title"
            className="mt-2 font-display text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.02] tracking-[-.03em] text-[#123F54] sm:text-[clamp(2.2rem,4.6vw,3.2rem)] lg:text-[clamp(2.35rem,2.8vw,3.3rem)]"
          >
            What We May Monitor as Your Pet Ages
          </h2>
        </motion.div>

        {/* Desktop infographic: fixed 3-column composition so every node stays visible and balanced. */}
        <div className="relative mx-auto mt-7 hidden max-w-[1380px] lg:block">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 1380 620"
            preserveAspectRatio="none"
          >
            <path d="M565 255 C530 215 505 175 475 118" fill="none" stroke="#F47A27" strokeWidth="2" opacity=".48" />
            <path d="M815 255 C850 215 875 175 905 118" fill="none" stroke="#D8A62A" strokeWidth="2" opacity=".48" />
            <path d="M552 310 C520 310 500 310 472 310" fill="none" stroke="#78AD51" strokeWidth="2" opacity=".48" />
            <path d="M828 310 C860 310 880 310 908 310" fill="none" stroke="#2BA0B5" strokeWidth="2" opacity=".48" />
            <path d="M565 365 C530 405 505 445 475 502" fill="none" stroke="#3886C2" strokeWidth="2" opacity=".48" />
            <path d="M815 365 C850 405 875 445 905 502" fill="none" stroke="#E66E4A" strokeWidth="2" opacity=".48" />

            {[{x:475,y:118,c:'#F47A27'},{x:905,y:118,c:'#D8A62A'},{x:472,y:310,c:'#78AD51'},{x:908,y:310,c:'#2BA0B5'},{x:475,y:502,c:'#3886C2'},{x:905,y:502,c:'#E66E4A'}].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="5" fill={p.c} opacity=".9" />
            ))}
          </svg>

          <div className="relative z-10 grid min-h-[620px] grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] grid-rows-3 items-center gap-x-10 gap-y-4 xl:grid-cols-[minmax(0,1fr)_300px_minmax(0,1fr)] xl:gap-x-12">
            <MonitorCard item={nodes[0]} index={0} className="col-start-1 row-start-1 w-full lg:min-h-[170px]" />
            <MonitorCard item={nodes[2]} index={2} className="col-start-1 row-start-2 w-full lg:min-h-[170px]" />
            <MonitorCard item={nodes[4]} index={4} className="col-start-1 row-start-3 w-full lg:min-h-[170px]" />

            <div className="col-start-2 row-start-1 row-span-3 flex items-center justify-center self-stretch">
              <SeniorPetHub />
            </div>

            <MonitorCard item={nodes[1]} index={1} className="col-start-3 row-start-1 w-full lg:min-h-[170px]" />
            <MonitorCard item={nodes[3]} index={3} className="col-start-3 row-start-2 w-full lg:min-h-[170px]" />
            <MonitorCard item={nodes[5]} index={5} className="col-start-3 row-start-3 w-full lg:min-h-[170px]" />
          </div>
        </div>

        {/* Mobile / tablet: same visual language, hub first and six clean cards below */}
        <div className="mx-auto mt-5 max-w-[860px] lg:hidden">
          <SeniorPetHub />
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {nodes.map((item, index) => (
              <MonitorCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
