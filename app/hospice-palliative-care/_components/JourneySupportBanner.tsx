import Image from "next/image";

const ASSET_BASE = "/images/hospice/journey-support";

export default function JourneySupportBanner() {
  return (
    <section
      id="journey-support"
      aria-labelledby="journey-support-heading"
      className="hospice-journey-banner relative isolate overflow-hidden bg-[#F8F2E7]"
    >
      <div className="relative min-h-[31rem] w-full overflow-hidden sm:min-h-[34rem] md:min-h-0 md:aspect-[3.15/1] lg:aspect-[2043/550]">
        <Image
          src={`${ASSET_BASE}/sunset-woman-dog.webp`}
          alt="A pet owner sitting beside a dog outdoors at sunset"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-[58%_center] md:object-center"
        />

        {/* Keeps the supplied lettering clear while preserving the cinematic photo. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,245,225,.48)_0%,rgba(255,245,225,.12)_30%,rgba(255,245,225,0)_53%,rgba(255,245,225,.08)_100%)] md:bg-[linear-gradient(90deg,rgba(255,245,225,.24)_0%,rgba(255,245,225,.04)_31%,rgba(255,245,225,0)_68%,rgba(255,245,225,.10)_100%)]"
        />

        <div className="absolute left-[4.5%] top-[5.5%] z-10 w-[48%] max-w-[18rem] sm:left-[5.5%] sm:top-[6%] sm:w-[42%] md:left-[11%] md:top-[12%] md:w-[25%] lg:left-[14.5%] lg:top-[16%] lg:w-[20.5%] md:max-w-none">
          <h2 id="journey-support-heading" className="sr-only">
            You Are Not Alone in This Journey
          </h2>

          <div data-hospice-animate className="relative w-full">
            <Image
              src={`${ASSET_BASE}/you-are-not-alone.webp`}
              alt=""
              width={1111}
              height={730}
              sizes="(max-width: 767px) 48vw, (max-width: 1023px) 25vw, 21vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div
          data-hospice-animate
          className="absolute bottom-[4.5%] right-[4%] z-10 w-[34%] max-w-[11rem] sm:right-[5%] sm:w-[30%] md:bottom-auto md:right-[6.5%] md:top-[14%] md:w-[15%] md:max-w-none lg:right-[8.3%] lg:top-[17%] lg:w-[12.5%]"
        >
          <p className="sr-only">More Comfortable Days Together</p>
          <Image
            src={`${ASSET_BASE}/more-comfortable-days.webp`}
            alt=""
            width={743}
            height={721}
            sizes="(max-width: 767px) 34vw, (max-width: 1023px) 15vw, 13vw"
            className="h-auto w-full object-contain drop-shadow-[0_4px_8px_rgba(47,77,62,.08)]"
          />
        </div>

        {/* Mobile-only soft fade protects the lowest lettering from darker landscape tones. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-[linear-gradient(0deg,rgba(254,240,211,.30),rgba(254,240,211,0))] md:hidden"
        />
      </div>
    </section>
  );
}
