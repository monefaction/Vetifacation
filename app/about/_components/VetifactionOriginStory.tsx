import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import { AboutEyebrow, AboutShell } from "./AboutPrimitives";

export default function VetifactionOriginStory() {
  return (
    <section className="overflow-hidden bg-vet-cream text-vet-body" aria-labelledby="about-origin-title">
      <div className="relative border-y border-vet-richTeal/10">
        <AboutShell className="relative max-w-[1920px] px-0 sm:px-0 lg:px-0">
          <div className="relative min-h-0 px-4 pb-8 pt-12 sm:min-h-[620px] sm:px-6 sm:pb-0 sm:pt-14 lg:min-h-[calc(100svh-293px)] lg:px-8 lg:py-12 xl:min-h-[calc(100svh-293px)]">
            <div aria-hidden="true" className="pointer-events-none absolute left-[-90px] top-[80px] h-[260px] w-[340px] opacity-65 sm:left-[-44px] sm:h-[300px] sm:w-[390px] lg:left-[2%] lg:top-[56px] lg:h-[300px] lg:w-[380px]">
              <Image src="/images/about/origin-story/story-shapes.webp" alt="" fill quality={90} sizes="380px" className="object-contain" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute right-[-105px] top-[70px] h-[270px] w-[350px] -scale-x-100 opacity-60 sm:right-[-46px] sm:h-[300px] sm:w-[390px] lg:right-[1%] lg:top-[50px] lg:h-[300px] lg:w-[380px]">
              <Image src="/images/about/origin-story/story-shapes.webp" alt="" fill quality={90} sizes="380px" className="object-contain" />
            </div>

            <div className="relative z-20 mx-auto max-w-[720px] text-center lg:max-w-[720px] lg:pt-[2vh]">
              <AboutEyebrow className="mb-2.5 text-vet-richTeal">OUR STORY</AboutEyebrow>
              <h2 id="about-origin-title" className="mx-auto max-w-[15ch] text-[clamp(2.55rem,9vw,4.4rem)] font-semibold leading-[.92] tracking-[-.045em] text-vet-deepTeal lg:text-[clamp(3.25rem,4.4vw,4.8rem)]">
                We Wanted Veterinary Care to Feel Closer.
              </h2>
              <p className="mx-auto mt-5 max-w-[650px] text-[16px] leading-7 text-vet-body sm:text-[1.02rem] sm:leading-8 lg:mt-4 lg:text-[0.96rem] lg:leading-7">
                Vetifaction began with a simple belief: veterinary care should fit into real life. Pets are more comfortable, more themselves, and more honestly seen at home — in the places they eat, sleep, and belong. That&apos;s where the full story lives, and that&apos;s where better decisions begin.
              </p>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-[1%] z-10 hidden h-[min(50vh,520px)] w-[330px] lg:block xl:left-[2%] xl:w-[360px]">
              <ViewportImage media="(min-width: 1024px)" src="/images/about/origin-story/story-dog.webp" alt="Golden retriever" fill quality={90} sizes="(max-width: 1279px) 330px, 360px" className="object-contain object-bottom" />
            </div>
            <div className="pointer-events-none absolute bottom-0 right-[1%] z-10 hidden h-[min(46vh,485px)] w-[300px] lg:block xl:right-[2%] xl:w-[330px]">
              <ViewportImage media="(min-width: 1024px)" src="/images/about/origin-story/story-cat.webp" alt="Cat" fill quality={90} sizes="(max-width: 1279px) 300px, 330px" className="object-contain object-bottom" />
            </div>
            <div className="pointer-events-none absolute left-[1.8%] top-[12%] z-20 hidden h-[132px] w-[144px] -rotate-6 lg:block xl:left-[2.4%] xl:top-[13%] xl:h-[146px] xl:w-[158px]" aria-hidden="true">
              <ViewportImage media="(min-width: 1024px)" src="/images/about/origin-story/same-great-pets.webp" alt="" fill quality={90} sizes="(max-width: 1279px) 144px, 158px" className="object-contain" />
            </div>
            <div className="pointer-events-none absolute right-[1.8%] top-[12%] z-20 hidden h-[136px] w-[144px] rotate-3 lg:block xl:right-[2.4%] xl:top-[13%] xl:h-[150px] xl:w-[158px]" aria-hidden="true">
              <ViewportImage media="(min-width: 1024px)" src="/images/about/origin-story/real-homes.webp" alt="" fill quality={90} sizes="(max-width: 1279px) 144px, 158px" className="object-contain" />
            </div>

            <div className="relative z-10 mx-auto mt-7 hidden w-full max-w-[560px] sm:block lg:hidden">
              <div className="mb-1 flex items-end justify-between gap-4 px-3 sm:px-7" aria-hidden="true">
                <div className="relative h-[68px] w-[92px] -rotate-4 sm:h-[82px] sm:w-[108px]">
                  <ViewportImage media="(min-width: 640px) and (max-width: 1023px)" src="/images/about/origin-story/same-great-pets.webp" alt="" fill quality={90} sizes="108px" className="object-contain" />
                </div>
                <div className="relative h-[70px] w-[92px] rotate-3 sm:h-[84px] sm:w-[108px]">
                  <ViewportImage media="(min-width: 640px) and (max-width: 1023px)" src="/images/about/origin-story/real-homes.webp" alt="" fill quality={90} sizes="108px" className="object-contain" />
                </div>
              </div>
              <div className="relative h-[250px] w-full sm:h-[310px]">
                <div className="absolute bottom-0 left-[-3%] h-[245px] w-[58%] sm:h-[305px] sm:w-[56%]">
                  <ViewportImage media="(min-width: 640px) and (max-width: 1023px)" src="/images/about/origin-story/story-dog.webp" alt="Golden retriever" fill quality={90} sizes="313px" className="object-contain object-bottom" />
                </div>
                <div className="absolute bottom-0 right-[-3%] h-[225px] w-[52%] sm:h-[282px] sm:w-[50%]">
                  <ViewportImage media="(min-width: 640px) and (max-width: 1023px)" src="/images/about/origin-story/story-cat.webp" alt="Cat" fill quality={90} sizes="280px" className="object-contain object-bottom" />
                </div>
              </div>
            </div>
          </div>
        </AboutShell>
      </div>

      <div className="border-y border-vet-aqua/30 bg-vet-sky/80">
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-5 px-5 py-7 sm:px-8 md:grid-cols-[150px_minmax(0,1fr)] md:gap-7 lg:min-h-[205px] lg:grid-cols-[190px_minmax(0,1fr)_1px_190px] lg:gap-8 lg:px-10 lg:py-5 xl:grid-cols-[205px_minmax(0,1fr)_1px_210px]">
          <div className="relative mx-auto h-[132px] w-[132px] sm:h-[148px] sm:w-[148px] lg:h-[180px] lg:w-[180px]">
            <Image src="/images/about/life-around-patient/vet-cat-circle.webp" alt="Veterinarian sharing a close, calm moment with a cat" fill quality={90} sizes="180px" className="object-contain" />
          </div>
          <div className="min-w-0 text-center md:text-left">
            <p className="font-display text-[clamp(2rem,8vw,3.4rem)] font-semibold leading-[.94] tracking-[-.035em] text-vet-deepTeal lg:text-[clamp(2.55rem,3.25vw,3.85rem)]">We don&apos;t only meet the patient.</p>
            <p className="mt-1.5 font-display text-[clamp(1.8rem,7vw,3rem)] font-semibold leading-[.96] tracking-[-.03em] text-[#F47A27] lg:text-[clamp(2.3rem,2.9vw,3.3rem)]">We meet the life around the patient.</p>
          </div>
          <div aria-hidden="true" className="mx-auto hidden h-[112px] w-px bg-vet-richTeal/30 lg:block" />
          <div className="mx-auto flex max-w-[260px] flex-col items-center text-center md:col-span-2 lg:col-span-1 lg:items-start lg:text-left">
            <p className="text-[0.68rem] font-bold uppercase leading-[1.75] tracking-[0.28em] text-vet-deepTeal sm:text-[0.72rem]">Different perspectives.<br />Better care.</p>
            <span aria-hidden="true" className="mt-3 h-[3px] w-11 rounded-full bg-[#F47A27]" />
          </div>
        </div>
      </div>
    </section>
  );
}
