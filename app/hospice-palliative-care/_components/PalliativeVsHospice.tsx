import Image from "next/image";

const ASSET_BASE = "/images/hospice/difference-reference";

export default function PalliativeVsHospice() {
  return (
    <section
      aria-labelledby="palliative-hospice-heading"
      className="hospice-palliative-intro relative isolate overflow-hidden border-y border-vet-deepTeal/[0.07] bg-[#FCF8EF] pb-2 sm:pb-3"
    >
      {/* Soft watercolor atmosphere behind the content. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,.94)_0%,rgba(255,255,255,.58)_38%,rgba(250,241,220,.72)_100%)]" />
        <div className="absolute left-[7%] top-[12%] h-44 w-44 rounded-full bg-[#DFF4EF]/55 blur-xl md:blur-3xl sm:h-64 sm:w-64" />
        <div className="absolute right-[5%] top-[10%] h-44 w-44 rounded-full bg-[#FFE5C9]/55 blur-xl md:blur-3xl sm:h-64 sm:w-64" />
      </div>

      {/* Decorative side foliage mirrors the supplied reference without covering the cards. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          data-hospice-parallax="0.14"
          className="absolute -bottom-10 -left-16 w-[8.5rem] opacity-50 sm:-bottom-20 sm:-left-24 sm:w-[15rem] sm:opacity-70 lg:-bottom-28 lg:-left-28 lg:w-[20rem] xl:-left-20 xl:w-[22rem]"
        >
          <Image
            src={`${ASSET_BASE}/foliage-left.webp`}
            alt=""
            width={1086}
            height={1448}
            sizes="(max-width: 639px) 140px, (max-width: 1023px) 240px, 352px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div
          data-hospice-parallax="0.14"
          className="absolute -bottom-10 -right-16 w-[8.5rem] opacity-50 sm:-bottom-20 sm:-right-24 sm:w-[15rem] sm:opacity-70 lg:-bottom-28 lg:-right-28 lg:w-[20rem] xl:-right-20 xl:w-[22rem]"
        >
          <Image
            src={`${ASSET_BASE}/foliage-right.webp`}
            alt=""
            width={1086}
            height={1448}
            sizes="(max-width: 639px) 140px, (max-width: 1023px) 240px, 352px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto max-w-[74rem]">
        <header className="mx-auto max-w-[60rem] text-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.23em] text-[#F27927] sm:text-[11px] lg:text-xs">
            Palliative Care &amp; Hospice
          </p>

          <h2
            id="palliative-hospice-heading"
            className="mx-auto mt-1.5 max-w-[54rem] font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.96] tracking-[-0.035em] text-vet-deepTeal sm:mt-2"
          >
            These Words Do Not Mean
            <span className="mt-1 block">“There Is Nothing Left to Do.”</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[46rem] text-[15px] leading-5 text-vet-deepTeal/75 sm:text-[14px] sm:leading-6 lg:text-[15px]">
            Palliative and hospice care focus on comfort, quality of life, and what matters most to you and your pet.
          </p>
        </header>

        <div className="mx-auto mt-5 grid max-w-[65rem] gap-4 sm:mt-6 sm:gap-5 lg:grid-cols-2 lg:gap-5 xl:gap-6">
          <article className="relative overflow-hidden rounded-[1.55rem] border border-white/90 bg-[linear-gradient(145deg,rgba(217,246,244,.96),rgba(237,249,245,.92))] px-5 py-5 text-center shadow-[0_18px_45px_rgba(0,77,83,.08)] sm:rounded-[1.75rem] sm:px-6 sm:py-5 lg:px-7 lg:py-5">
            <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-36 w-36 rounded-full bg-white/70 blur-lg md:blur-2xl" />

            <div className="relative mx-auto h-[3.15rem] w-[3.15rem] sm:h-[3.5rem] sm:w-[3.5rem] lg:h-[3.25rem] lg:w-[3.25rem]">
              <Image
                src={`${ASSET_BASE}/palliative-leaf-watercolor.webp`}
                alt=""
                fill
                sizes="72px"
                className="object-contain"
              />
            </div>

            <h3 className="mt-1.5 font-display text-[clamp(1.65rem,2.7vw,2.15rem)] font-semibold leading-none text-vet-deepTeal">
              Palliative Care
            </h3>
            <p className="mt-1.5 font-display text-[clamp(1.05rem,1.75vw,1.25rem)] font-semibold leading-tight text-vet-deepTeal">
              Comfort Can Be Part of Treatment.
            </p>
            <p className="mx-auto mt-2.5 max-w-[29rem] text-[15px] leading-[1.5] text-vet-deepTeal/80 sm:text-[13px] sm:leading-[1.52] lg:text-[13.5px]">
              Palliative care focuses on relieving symptoms, reducing discomfort, and supporting quality of life. It may be appropriate for pets living with chronic, progressive, serious, or life-limiting illness. Palliative care does not automatically mean stopping other treatment.
            </p>
          </article>

          <article className="relative overflow-hidden rounded-[1.55rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,233,215,.96),rgba(255,243,228,.94))] px-5 py-5 text-center shadow-[0_18px_45px_rgba(242,121,39,.08)] sm:rounded-[1.75rem] sm:px-6 sm:py-5 lg:px-7 lg:py-5">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/60 blur-lg md:blur-2xl" />

            <div className="relative mx-auto h-[3.15rem] w-[3.15rem] sm:h-[3.5rem] sm:w-[3.5rem] lg:h-[3.25rem] lg:w-[3.25rem]">
              <Image
                src={`${ASSET_BASE}/hospice-heart-watercolor.webp`}
                alt=""
                fill
                sizes="72px"
                className="object-contain"
              />
            </div>

            <h3 className="mt-1.5 font-display text-[clamp(1.65rem,2.7vw,2.15rem)] font-semibold leading-none text-[#E8651B]">
              Hospice Care
            </h3>
            <p className="mt-1.5 font-display text-[clamp(1.05rem,1.75vw,1.25rem)] font-semibold leading-tight text-[#E8651B]">
              When the Journey Becomes About the Time Ahead.
            </p>
            <p className="mx-auto mt-2.5 max-w-[29rem] text-[15px] leading-[1.5] text-vet-deepTeal/80 sm:text-[13px] sm:leading-[1.52] lg:text-[13.5px]">
              Hospice is a later stage of comfort-focused care for pets approaching the end of life. The conversation expands beyond symptoms to include comfort, guidance, crisis planning, quality of life, and how the family would like the final stage of life to unfold.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-3 max-w-[32rem] sm:mt-4 sm:max-w-[36rem] lg:mt-4 lg:max-w-[34rem]" data-hospice-animate>
          <p className="sr-only">
            There may come a point when we cannot change the diagnosis. We can still change how the journey feels.
          </p>
          <Image
            src={`${ASSET_BASE}/journey-quote.webp`}
            alt=""
            width={2048}
            height={682}
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 576px, 544px"
            className="mx-auto h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
