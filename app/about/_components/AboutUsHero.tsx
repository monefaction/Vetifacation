import Image from "next/image";
import { AboutShell } from "./AboutPrimitives";

export default function AboutUsHero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-vet-deepTeal text-vet-cream"
      aria-labelledby="about-hero-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_4%,rgba(88,200,196,.12),transparent_31%),radial-gradient(circle_at_3%_92%,rgba(8,124,122,.32),transparent_40%)]"
      />

      <AboutShell className="relative py-0">
        <div className="relative min-h-[590px] sm:min-h-[650px] md:min-h-[640px] lg:min-h-[560px] xl:min-h-[610px] 2xl:min-h-[640px]">
          <div className="relative z-30 mx-auto max-w-[420px] pt-10 text-center sm:pt-12 lg:absolute lg:left-0 lg:top-1/2 lg:mx-0 lg:max-w-[31%] lg:-translate-y-1/2 lg:pt-0 lg:text-left">
            <h1
              id="about-hero-title"
              className="text-[clamp(4.8rem,22vw,7rem)] font-semibold leading-[.72] tracking-[-.065em] text-vet-cream lg:text-[clamp(6.5rem,8.6vw,9.6rem)]"
            >
              About
              <span className="block">us</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[20rem] text-[0.7rem] font-bold uppercase leading-5 tracking-[0.26em] text-vet-cream/85 lg:mx-0 lg:mt-7 lg:max-w-[18rem] lg:text-[0.74rem]">
              Different places. A brighter kind of care.
            </p>
            <span aria-hidden="true" className="mx-auto mt-4 block h-[3px] w-14 rounded-full bg-[#F47A27] lg:mx-0" />
          </div>

          <div className="absolute bottom-0 left-1/2 z-20 h-[360px] w-[500px] max-w-none -translate-x-1/2 sm:h-[455px] sm:w-[640px] md:h-[505px] md:w-[720px] lg:left-[50%] lg:h-full lg:w-[67%] lg:translate-x-[-35%] xl:w-[65%] 2xl:w-[63%]">
            <div aria-hidden="true" className="absolute inset-0">
              <Image
                src="/images/about/hero/orbit-frame.webp"
                alt=""
                fill
                priority
                quality={90}
                sizes="(max-width: 639px) 700px, (max-width: 1023px) 760px, 67vw"
                className="object-contain object-bottom"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[91%] sm:h-[93%] lg:h-[94%]">
              <Image
                src="/images/about/hero/about-vet-dog-cat.webp"
                alt="Vetifaction veterinarian with a German Shepherd and an orange cat during compassionate veterinary care at home"
                fill
                priority
                quality={90}
                sizes="(max-width: 639px) 700px, (max-width: 1023px) 760px, 67vw"
                className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(1,41,44,.22)]"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute right-[1%] top-[12%] z-30 hidden h-[190px] w-[17%] lg:block" aria-hidden="true">
            <Image
              src="/images/about/hero/healthier-happier-at-home.webp"
              alt=""
              fill
              loading="eager"
              quality={90}
              sizes="17vw"
              className="object-contain [filter:brightness(0)_invert(1)]"
            />
          </div>

          <div className="pointer-events-none absolute bottom-[9%] left-[23%] z-30 hidden h-[96px] w-[96px] lg:block" aria-hidden="true">
            <Image src="/images/about/hero/paw-badge.webp" alt="" fill quality={90} sizes="96px" className="object-contain" />
          </div>

          <div className="pointer-events-none absolute bottom-[9%] right-2 z-30 hidden text-right lg:block" aria-hidden="true">
            <p className="text-[0.64rem] font-bold uppercase leading-[1.7] tracking-[0.28em] text-vet-cream/80">
              Pets<br />People<br />Bigger<br />Stories
            </p>
          </div>
        </div>
      </AboutShell>
    </section>
  );
}
