import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Home, Sparkles } from "lucide-react";
import BookingButton from "@/components/buttons/BookingButton";
import { business } from "@/data/business";
import { HomeScreenReveal } from "@/components/effects/HomePageMotion";

export default function HomeFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-vet-ivory pb-14 pt-24 md:pb-16 md:pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-vet-sky/45 blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-vet-gold/20 blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <HomeScreenReveal
          preset="scale"
          amount={0.2}
          className="relative overflow-visible rounded-[2rem] md:rounded-[2.35rem]"
        >
          <div className="relative overflow-visible rounded-[2rem] border border-vet-deepTeal/10 bg-vet-orange shadow-[0_30px_80px_rgba(18,63,67,.16)] md:rounded-[2.35rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
            >
              <div className="absolute -left-16 -top-28 h-72 w-72 rounded-full border border-white/18" />
              <div className="absolute left-[38%] top-[-5rem] h-72 w-72 rounded-[45%] border border-vet-gold/24" />
              <div className="absolute -bottom-20 right-[21%] h-64 w-64 rounded-full bg-vet-tangerine/30 blur-xl md:blur-3xl" />
              <Image
                src="/patterns/vetifaction/paw-solid.png"
                alt=""
                width={220}
                height={220}
                loading="lazy"
                fetchPriority="low"
                sizes="220px"
                className="absolute -right-10 bottom-4 opacity-[.055]"
              />
            </div>

            <div className="relative grid min-h-[420px] items-center gap-8 px-6 py-10 sm:px-8 md:px-10 md:py-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-2 lg:px-12 xl:px-14">
              <div className="relative z-20 text-center lg:max-w-[44rem] lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/14 px-4 py-2 font-subheading text-xs uppercase tracking-[.16em] text-white backdrop-blur-sm">
                  <Heart className="h-4 w-4 text-vet-gold" aria-hidden="true" />
                  Care. Comfort. Compassion.
                </div>

                <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.65rem,4.4vw,4.9rem)] leading-[.92] tracking-[-.025em] text-vet-warmCream drop-shadow-[0_2px_0_rgba(18,63,67,.08)]">
                  Veterinary Care That Meets Your Pet Where They&apos;re Most Comfortable
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-6 text-white/90 md:text-base md:leading-7 lg:mx-0">
                  {business.slogan} Request a visit or use online booking to take the next step with Vetifaction.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <BookingButton className="min-w-[190px] border border-vet-deepTeal/10 bg-vet-warmCream text-vet-deepTeal shadow-[0_14px_34px_rgba(18,63,67,.14)] hover:-translate-y-0.5 hover:bg-vet-gold hover:text-vet-deepTeal" />
                  <Link
                    href="/contact"
                    className="focus-ring inline-flex min-h-12 min-w-[190px] items-center justify-center gap-2 rounded-full border border-white/70 bg-white/12 px-6 text-sm font-extrabold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-vet-deepTeal"
                  >
                    Contact Vetifaction <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] text-white/80 lg:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2">
                    <Home className="h-3.5 w-3.5" aria-hidden="true" /> In-home care
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Calm experience
                  </span>
                </div>
              </div>

              <div className="relative z-10 mx-auto h-[330px] w-full max-w-[30rem] sm:h-[385px] lg:h-[455px] lg:max-w-none xl:h-[475px]">
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-1/2 h-24 w-[76%] -translate-x-1/2 rounded-[50%] bg-vet-deepTeal/16 blur-lg md:blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-[-10%] h-[76%] w-[92%] rounded-t-[48%] bg-vet-warmCream/92 lg:right-[-7%] lg:h-[78%]"
                />

                <Image
                  src="/images/home/cta-cat-cutout.webp"
                  alt="Curious gray and white kitten peeking over the Vetifaction call-to-action panel"
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="pointer-events-none object-contain object-bottom drop-shadow-[0_22px_30px_rgba(18,63,67,.22)] sm:scale-[1.06] lg:translate-x-5 lg:-translate-y-[4.6rem] lg:scale-[1.34] xl:translate-x-8 xl:-translate-y-[5.15rem] xl:scale-[1.4]"
                />

                <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-vet-deepTeal/10 bg-white/95 px-4 py-2 text-center shadow-card backdrop-blur sm:bottom-4 lg:bottom-3 lg:left-[47%]">
                  <p className="font-display text-base font-semibold leading-none text-vet-deepTeal">Care starts at home</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-vet-orange">Vetifaction</p>
                </div>
              </div>
            </div>
          </div>
        </HomeScreenReveal>
      </div>
    </section>
  );
}
