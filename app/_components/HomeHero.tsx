import Image, { getImageProps } from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import { PawPrint, Phone } from "lucide-react";
import BookingButton from "@/components/buttons/BookingButton";
import { contactConfig } from "@/config/contact";
import { HomeHeroItem, HomeHeroSequence } from "@/components/effects/HomePageMotion";

const heroAssets = {
  background: "/images/home/hero-premium/background.webp",
  pets: "/images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston.webp",
  petsMobile: "/images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston-mobile.webp",
  heart: "/images/home/hero-premium/icon-heart-paw-small.webp",
  cross: "/images/home/hero-premium/icon-medical-cross-small.webp",
  stethoscope: "/images/home/hero-premium/icon-stethoscope-small.webp",
} as const;

const MOBILE_HERO_SIZES = "(max-width: 462px) calc(100vw - 32px), 430px";
const DESKTOP_HERO_SIZES = "(max-width: 1023px) 48vw, 43vw";

/** Viewport-specific hero preloads ensure the real LCP illustration wins the
 * initial download race, without downloading both mobile and desktop variants.
 * These srcsets match the two picture branches exactly. */
function HeroImagePreloads() {
  const mobile = getImageProps({
    src: heroAssets.petsMobile, alt: "", fill: true, sizes: MOBILE_HERO_SIZES, quality: 78,
  }).props;
  const desktop = getImageProps({
    src: heroAssets.pets, alt: "", fill: true, sizes: DESKTOP_HERO_SIZES, quality: 78,
  }).props;

  return (
    <>
      <link rel="preload" as="image" href="/images/home/hero-premium/background-mobile.webp" media="(max-width: 767px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/home/hero-premium/background-desktop.webp" media="(min-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={mobile.srcSet} imageSizes={mobile.sizes} fetchPriority="high" />
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={desktop.srcSet} imageSizes={desktop.sizes} fetchPriority="high" />
    </>
  );
}

function FloatingIcon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full border border-vet-gold/25 bg-vet-ivory/95 shadow-[0_16px_38px_rgba(18,63,67,.14)] backdrop-blur-sm ${className}`}
      aria-hidden="true"
    >
      <Image src={src} alt="" width={160} height={160} unoptimized loading="lazy" className="h-[72%] w-[72%] object-contain" />
    </div>
  );
}

function HeroCopy({ compact = false }: { compact?: boolean }) {
  return (
    <HomeHeroSequence className={compact ? "text-center" : "text-left"}>
      <HomeHeroItem direction="left">
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-vet-richTeal/10 bg-[#EAF1D9]/90 text-vet-deepTeal shadow-[0_10px_28px_rgba(18,63,67,.07)] backdrop-blur-sm ${
            compact ? "px-3 py-2" : "px-4 py-2.5"
          }`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-vet-richTeal text-white shadow-sm">
            <PawPrint className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className={`${compact ? "text-[10px]" : "text-[12px]"} font-extrabold uppercase tracking-[.09em]`}>
            Mobile In-Home Veterinary Care
          </span>
        </div>
      </HomeHeroItem>

      <HomeHeroItem>
        <h1
          className={`${compact ? "mt-4 text-[clamp(3rem,13vw,4.15rem)] leading-[.88]" : "mt-6 text-[clamp(4rem,6.3vw,6.5rem)] leading-[.86]"} font-display font-semibold tracking-[-.045em] text-vet-deepTeal`}
        >
          Veterinary Care
          <span className="block text-[#F47A27]">That Comes Home</span>
        </h1>
      </HomeHeroItem>

      <HomeHeroItem>
        <p className={`${compact ? "mt-4 text-[1.18rem]" : "mt-5 text-[1.55rem]"} font-subheading font-semibold leading-tight text-vet-deepTeal`}>
          Care. Comfort. Compassion. <span className="italic text-[#F47A27]">Unleashed.</span>
        </p>
      </HomeHeroItem>

      <HomeHeroItem>
        <div
          className={`${compact ? "mx-auto mt-4 max-w-[34rem] space-y-2.5 text-[13px] leading-[1.65]" : "mt-6 max-w-[640px] space-y-4 text-[15px] leading-[1.75]"} text-vet-body`}
        >
          <p>
            Professional veterinary care delivered in the comfort of your home, with <strong className="font-extrabold text-vet-deepTeal">personalized</strong> attention to your pet&apos;s individual needs and your family&apos;s concerns.
          </p>
          <p>
            From wellness and medical visits to senior care, hospice, quality-of-life support, and compassionate end-of-life care, Vetifaction brings <strong className="font-extrabold text-vet-deepTeal">personalized</strong> veterinary care directly to you.
          </p>
        </div>
      </HomeHeroItem>

      <HomeHeroItem direction="left">
        <div className={`${compact ? "mt-4 grid gap-2.5" : "mt-6 flex flex-wrap items-center gap-3"}`}>
          <BookingButton
            className={`${compact ? "min-h-[54px] w-full justify-center" : "min-h-[54px] min-w-[230px]"} rounded-full bg-[#F47A27] px-6 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(244,122,39,.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-vet-tangerine`}
          />
          <a
            href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`}
            className={`focus-ring inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-[#F47A27]/75 bg-vet-ivory/80 px-4 text-vet-deepTeal shadow-[0_10px_26px_rgba(18,63,67,.08)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white ${compact ? "w-full" : "min-w-[255px]"}`}
            aria-label={`Call Vetifaction at ${contactConfig.phone}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-vet-richTeal text-white">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-[9px] font-black uppercase tracking-[.12em] text-vet-muted">Call Vetifaction</span>
              <span className="mt-0.5 block text-[13px] font-extrabold">{contactConfig.phone}</span>
            </span>
          </a>
        </div>
      </HomeHeroItem>

    </HomeHeroSequence>
  );
}

function MobileHero() {
  return (
    <section className="relative isolate overflow-hidden bg-transparent pb-3 pt-3 text-vet-deepTeal md:hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-vet-ivory/[.97] via-vet-ivory/[.88] to-vet-ivory/[.25]" />
      <div className="absolute bottom-0 right-0 -z-10 h-[52%] w-full bg-gradient-to-t from-vet-richTeal/[.09] to-transparent" />

      <div className="relative mx-auto max-w-[620px] px-4">
        <HeroCopy compact />

        <HomeHeroSequence className="relative -mb-3 mt-3">
          <HomeHeroItem>
            <div className="relative mx-auto h-[360px] max-w-[430px] overflow-visible min-[390px]:h-[400px]">
              <div className="absolute bottom-4 left-1/2 h-14 w-[78%] -translate-x-1/2 rounded-full bg-vet-deepTeal/20 blur-lg md:blur-2xl" aria-hidden="true" />
              <div className="absolute inset-0 z-10 overflow-hidden">
                <ViewportImage
                  media="(max-width: 767px)"
                  src={heroAssets.petsMobile}
                  alt="Siberian husky dog and gray tabby cat together, representing Vetifaction in-home veterinary care in Greater Houston"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  quality={78}
                  sizes={MOBILE_HERO_SIZES}
                  className="origin-top object-contain object-bottom scale-[1.14] drop-shadow-[0_22px_28px_rgba(18,63,67,.18)] min-[390px]:scale-[1.16]"
                />
              </div>

              <FloatingIcon src={heroAssets.heart} className="absolute right-2 top-5 z-20 h-14 w-14 min-[390px]:right-4 min-[390px]:h-16 min-[390px]:w-16" />
              <FloatingIcon src={heroAssets.cross} className="absolute right-0 top-[42%] z-20 h-[52px] w-[52px] min-[390px]:h-[60px] min-[390px]:w-[60px]" />
              <FloatingIcon src={heroAssets.stethoscope} className="absolute bottom-12 left-1 z-20 h-14 w-14 min-[390px]:left-3 min-[390px]:h-16 min-[390px]:w-16" />
            </div>
          </HomeHeroItem>
        </HomeHeroSequence>
      </div>
    </section>
  );
}

function DesktopHero() {
  return (
    <section className="relative isolate hidden min-h-[640px] overflow-hidden bg-transparent text-vet-deepTeal md:block xl:min-h-[680px]">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-vet-ivory/[.72] via-vet-ivory/[.22] to-transparent" />
      <div className="pointer-events-none absolute left-[48%] top-16 -z-10 h-52 w-52 rounded-full bg-vet-gold/[.12] blur-xl md:blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[640px] max-w-content grid-cols-[minmax(0,1.03fr)_minmax(420px,.97fr)] items-center gap-3 px-6 py-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(500px,.92fr)] xl:min-h-[680px] xl:px-8 xl:py-9">
        <div className="relative z-20 max-w-[720px] pb-2">
          <HeroCopy />
        </div>

        <HomeHeroSequence className="relative z-10 h-full min-h-[570px] xl:min-h-[600px]">
          <HomeHeroItem className="absolute inset-x-0 top-12 -bottom-12 overflow-hidden">
            <div className="absolute bottom-4 left-[49%] h-14 w-[72%] -translate-x-1/2 rounded-full bg-vet-deepTeal/18 blur-lg md:blur-2xl" aria-hidden="true" />
            <ViewportImage
              media="(min-width: 768px)"
              src={heroAssets.pets}
              alt="Siberian husky dog and gray tabby cat together, representing Vetifaction in-home veterinary care in Greater Houston"
              fill
              loading="eager"
              fetchPriority="high"
              quality={78}
              sizes={DESKTOP_HERO_SIZES}
              className="z-10 origin-top object-contain object-bottom scale-[1.09] drop-shadow-[0_28px_38px_rgba(18,63,67,.17)] lg:scale-[1.1] xl:scale-[1.11]"
            />
          </HomeHeroItem>
        </HomeHeroSequence>

        <div className="pointer-events-none absolute right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-5 lg:right-5 xl:right-8" aria-hidden="true">
          <FloatingIcon src={heroAssets.heart} className="h-[72px] w-[72px] xl:h-[82px] xl:w-[82px]" />
          <FloatingIcon src={heroAssets.cross} className="h-[72px] w-[72px] xl:h-[82px] xl:w-[82px]" />
          <FloatingIcon src={heroAssets.stethoscope} className="h-[72px] w-[72px] xl:h-[82px] xl:w-[82px]" />
        </div>
      </div>
    </section>
  );
}

export default function HomeHero() {
  return (
    <div className="relative isolate bg-vet-warmCream md:bg-vet-ivory">
      <HeroImagePreloads />
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/home/hero-premium/background-mobile.webp" />
        <Image
          src="/images/home/hero-premium/background-desktop.webp"
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="pointer-events-none -z-30 object-cover object-[62%_center] opacity-95 md:object-center md:opacity-100"
        />
      </picture>
      <MobileHero />
      <DesktopHero />
    </div>
  );
}
