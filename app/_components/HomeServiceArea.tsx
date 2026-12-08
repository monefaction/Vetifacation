import Image from "next/image";
import Link from "next/link";
import { cityPages } from "@/data/city-pages";
import { CheckCircle2, Heart, Home, MapPin } from "lucide-react";
import { serviceAreas } from "@/data/locations";
import { HomeScreenReveal, HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

const cityStyles = [
  { card: "border-vet-aqua/35 bg-vet-sky/70", icon: "bg-vet-richTeal text-white" },
  { card: "border-vet-gold/40 bg-vet-warmCream/80", icon: "bg-vet-gold text-vet-deepTeal" },
  { card: "border-vet-freshSage/45 bg-vet-sage/75", icon: "bg-vet-freshSage text-vet-deepTeal" },
  { card: "border-vet-blue/35 bg-vet-sky/55", icon: "bg-vet-blue text-white" },
  { card: "border-vet-orange/30 bg-vet-orange/10", icon: "bg-vet-orange text-white" },
  { card: "border-vet-aqua/35 bg-vet-aqua/10", icon: "bg-vet-aqua text-vet-deepTeal" },
  { card: "border-vet-gold/35 bg-vet-gold/10", icon: "bg-vet-tangerine text-white" },
  { card: "border-vet-richTeal/25 bg-white", icon: "bg-vet-deepTeal text-white" },
] as const;

export default function HomeServiceArea() {
  return (
    <section className="relative overflow-hidden bg-vet-ivory py-14 md:py-16" aria-labelledby="home-service-area-title">
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-vet-gold/12 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-content min-w-0 px-4 md:px-6 xl:px-8">
        <HomeScreenReveal preset="soft" className="text-center" amount={0.25}>
          <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">Our Service Area</p>
          <h2
            id="home-service-area-title"
            className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.55rem,4vw,4rem)] leading-[.98] text-vet-deepTeal"
          >
            Proudly Serving Greater Houston
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-7 text-vet-muted md:text-base">
            We bring in-home veterinary care to pet families across the Greater Houston area and surrounding communities.
          </p>
        </HomeScreenReveal>

        <HomeStagger className="mt-8 grid min-w-0 grid-cols-1 gap-3 min-[430px]:grid-cols-2 md:grid-cols-4 xl:gap-4" delay={0.05} stagger={0.075} amount={0.14}>
          {serviceAreas.map((area, index) => {
            const style = cityStyles[index % cityStyles.length];

            return (
              <HomeStaggerItem key={area} direction={index % 2 === 0 ? "left" : "right"}>
              <Link
                href={`/${cityPages[index].slug}`}
                aria-label={`Explore mobile veterinary care in ${area}, Texas`}
                className={`group flex min-h-[86px] min-w-0 items-center gap-3 rounded-[1.35rem] border p-3.5 text-left shadow-[0_10px_28px_rgba(18,63,67,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-card ${style.card}`}
              >
                <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm ${style.icon}`}>
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[1.35rem] leading-none text-vet-deepTeal md:text-[1.45rem]">{area}</p>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-vet-muted">
                    <CheckCircle2 className="h-3.5 w-3.5 text-vet-richTeal" aria-hidden="true" />
                    Service area
                  </span>
                </div>
              </Link>
              </HomeStaggerItem>
            );
          })}
        </HomeStagger>

        <div className="mt-6 grid w-full min-w-0 overflow-hidden rounded-[2rem] border border-vet-deepTeal/10 bg-white shadow-[0_22px_60px_rgba(18,63,67,.10)] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,.75fr)]">
          <HomeScreenReveal
            preset="left"
            className="relative aspect-[1672/941] min-w-0 overflow-hidden border-b border-vet-deepTeal/10 bg-vet-warmCream lg:border-b-0 lg:border-r"
            amount={0.18}
          >
            <Image
              src="/images/locations/service-area-map.webp"
              alt="Vetifaction Greater Houston service-area map with highlighted service communities"
              fill
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1439px) 68vw, 950px"
              className="object-contain object-center"
              priority={false}
            />
          </HomeScreenReveal>

          <HomeScreenReveal preset="right" className="flex min-w-0 items-center bg-gradient-to-br from-vet-cream via-white to-vet-sky/35 p-6 md:p-8 lg:p-9" delay={0.06} amount={0.2}>
            <div className="min-w-0 w-full text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-vet-orange shadow-card">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[.16em] text-vet-orange">Mobile care, brought home</p>
              <h3 className="mt-2 font-display text-[clamp(2rem,3vw,3rem)] leading-none text-vet-deepTeal">We Come to You</h3>
              <p className="mx-auto mt-4 max-w-sm text-[15.5px] leading-7 text-vet-muted">
                Quality veterinary care in the place your pet feels most comfortable — home.
              </p>
              <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-3 rounded-[1.25rem] border border-vet-richTeal/10 bg-white p-4 shadow-sm">
                <Home className="h-6 w-6 text-vet-richTeal" aria-hidden="true" />
                <span className="text-left text-xs font-semibold leading-5 text-vet-body">Calm, convenient visits throughout the Vetifaction service area.</span>
              </div>
            </div>
          </HomeScreenReveal>
        </div>
      </div>
    </section>
  );
}
