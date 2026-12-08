import Image from "next/image";
import { doctor } from "@/data/doctor";
import ViewportImage from "@/components/media/ViewportImage";
import { AboutShell } from "./AboutPrimitives";

export default function FounderLetter() {
  return (
    <section className="relative overflow-hidden bg-vet-cream py-9 sm:py-11 md:py-14 lg:min-h-[calc(100svh-88px)] lg:py-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-vet-deepTeal/10" />

      <AboutShell className="relative max-w-[1920px] lg:min-h-[calc(100svh-88px)]">
        <div className="grid gap-5 sm:gap-7 lg:min-h-[calc(100svh-88px)] lg:grid-cols-[0.92fr_0.92fr_1.42fr] lg:items-center lg:gap-10 xl:grid-cols-[0.95fr_0.95fr_1.45fr] xl:gap-12">
          <div className="relative order-2 mx-auto h-[340px] w-full max-w-[430px] sm:h-[405px] lg:order-1 lg:h-full lg:max-w-none">
            <div className="absolute left-[7%] top-[13%] h-[58%] w-[58%] sm:left-[10%] sm:top-[10%] sm:h-[62%] sm:w-[62%] lg:left-[14%] lg:top-[13%] lg:h-[64%] lg:w-[64%]" aria-hidden="true">
              <Image
                src="/images/about/team-founder/founder-orbs.webp"
                alt=""
                fill
                quality={90}
                sizes="(max-width: 1023px) 320px, 360px"
                className="object-contain"
              />
            </div>

            <div className="absolute bottom-0 left-1/2 z-10 h-[90%] w-[82%] -translate-x-1/2 sm:h-[94%] sm:w-[82%] lg:left-[51%] lg:h-[100%] lg:w-[94%]">
              <Image
                src={doctor.image}
                alt="Dr. Obaid Ullah"
                fill
                quality={90}
                sizes="(max-width: 639px) 390px, (max-width: 1023px) 430px, 470px"
                className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(18,63,67,.16)]"
              />
            </div>

            <div className="absolute left-[0%] top-[4%] hidden h-[34%] w-[25%] lg:block xl:left-[1%] xl:top-[3%] xl:h-[36%] xl:w-[26%]" aria-hidden="true">
              <ViewportImage
                media="(min-width: 1024px)"
                src="/images/about/team-founder/founder-thoughtful-care.webp"
                alt=""
                fill
                quality={90}
                sizes="170px"
                className="object-contain"
              />
            </div>

            <div className="absolute left-[1%] top-[12%] z-20 h-[118px] w-[92px] sm:left-[3%] sm:top-[15%] sm:h-[145px] sm:w-[112px] lg:hidden" aria-hidden="true">
              <ViewportImage media="(max-width: 1023px)" src="/images/about/team-founder/founder-thoughtful-care.webp" alt="" fill quality={90} sizes="112px" className="object-contain" />
            </div>
            <div className="absolute bottom-[8%] right-[0%] z-20 h-[112px] w-[92px] sm:bottom-[10%] sm:right-[2%] sm:h-[138px] sm:w-[112px] lg:hidden" aria-hidden="true">
              <ViewportImage media="(max-width: 1023px)" src="/images/about/team-founder/founder-more-than-medicine.webp" alt="" fill quality={90} sizes="112px" className="object-contain" />
            </div>
          </div>

          <div className="order-1 text-center lg:order-2 lg:text-left">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.32em] text-vet-richTeal sm:text-xs">OUR FOUNDER</p>
            <h2 className="mt-2 text-[clamp(2.65rem,12vw,4.7rem)] leading-[0.92] text-vet-deepTeal sm:mt-3 lg:max-w-[430px] lg:text-[clamp(3.2rem,5vw,5rem)]">
              A Letter from<br className="hidden lg:block" /> Dr. Obaid
            </h2>
            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F47A27] lg:mx-0" aria-hidden="true" />


          </div>

          <div className="order-3 relative lg:pr-[150px] xl:pr-[190px]">
            <blockquote className="relative border-l-4 border-[#F47A27] pl-5 text-base leading-7 text-vet-body sm:pl-6 sm:text-lg sm:leading-8 lg:border-l-0 lg:pl-0 lg:text-[1.02rem] lg:leading-7 xl:text-lg xl:leading-8">
              <span className="font-display text-[2.8rem] leading-none text-vet-richTeal lg:hidden" aria-hidden="true">“</span>
              <span>
                I started Vetifaction because I believe that the best care happens when we understand the whole patient — not just the medical case, but their environment, their routines, and the people who love them. Bringing veterinary care into the home allows us to see the bigger picture, make more thoughtful decisions, and give pets the compassionate, individualized care they deserve.
              </span>
              <span className="font-display text-[2.8rem] leading-none text-vet-richTeal lg:hidden" aria-hidden="true">”</span>
            </blockquote>

            <p className="mt-5 font-display text-2xl font-semibold text-vet-deepTeal sm:text-3xl">— Dr. Obaid Ullah</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-vet-richTeal">Veterinarian</p>

            <div className="absolute right-[1%] bottom-[4%] hidden h-[34%] w-[21%] lg:block xl:right-[2%] xl:bottom-[3%] xl:h-[36%] xl:w-[22%]" aria-hidden="true">
              <ViewportImage
                media="(min-width: 1024px)"
                src="/images/about/team-founder/founder-more-than-medicine.webp"
                alt=""
                fill
                quality={90}
                sizes="180px"
                className="object-contain object-right-bottom"
              />
            </div>
          </div>
        </div>
      </AboutShell>
    </section>
  );
}
