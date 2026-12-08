import Image from "next/image";
import { business } from "@/data/business";
import { HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

const highlights = [
  { icon: "/icons/vetifaction/home.png", label: "In-Home Veterinary Visits" },
  { icon: "/icons/vetifaction/heart.png", label: "Personalized Care" },
  { icon: "/icons/vetifaction/location-pin.png", label: "Greater Houston Service Area" },
  { icon: "/icons/vetifaction/clock.png", label: business.hours.label },
] as const;

export default function HomeHeroHighlights() {
  return (
    <section aria-label="Vetifaction visit highlights" className="relative z-10 overflow-hidden bg-vet-gold text-vet-deepTeal">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-vet-gold via-vet-gold to-vet-tangerine/[.22]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-12 -top-16 h-40 w-40 rounded-full bg-white/[.2] blur-xl md:blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 -bottom-20 h-44 w-44 rounded-full bg-vet-orange/[.15] blur-xl md:blur-3xl" aria-hidden="true" />

      <HomeStagger className="relative mx-auto grid w-full max-w-content min-w-0 grid-cols-2 gap-x-2 px-4 sm:gap-x-0 md:px-6 lg:grid-cols-4 xl:px-8" delay={0.05} stagger={0.08} amount={0.35}>
        {highlights.map((item, index) => (
          <HomeStaggerItem key={item.label} hover={false} direction="up">
          <div
            className="group relative flex min-h-[112px] min-w-0 flex-col items-center justify-center gap-2 px-1.5 py-4 text-center sm:min-h-[116px] sm:flex-row sm:gap-4 sm:px-3 sm:py-5 lg:px-5"
          >
            {index > 0 ? (
              <span className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-vet-deepTeal/[.22] lg:block" aria-hidden="true" />
            ) : null}
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-vet-deepTeal/[.1] bg-white/[.38] shadow-[0_8px_18px_rgba(18,63,61,.08)] transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-white/[.55] sm:h-12 sm:w-12">
              <Image src={item.icon} alt="" width={26} height={26} sizes="26px" className="h-6 w-6 object-contain sm:h-7 sm:w-7" />
            </span>
            <span className="min-w-0 max-w-[180px] break-words font-subheading text-[13px] font-semibold leading-[1.2] tracking-[-.01em] sm:text-[15px]">
              {item.label}
            </span>
          </div>
          </HomeStaggerItem>
        ))}
      </HomeStagger>
    </section>
  );
}
