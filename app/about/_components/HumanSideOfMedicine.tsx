import Image from "next/image";

const humanSide = {
  dog: "/images/about/human-side/about-human-side-beagle.webp",
  blob: "/images/about/human-side/aqua-blob.webp",
  badge: "/images/about/human-side/same-love-new-possibilities.webp",
};

export default function HumanSideOfMedicine() {
  return (
    <section
      aria-labelledby="human-side-title"
      className="relative isolate w-full overflow-hidden border-y border-vet-deepTeal/10 bg-vet-sky/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_16%,rgba(88,200,196,.17),transparent_26%),radial-gradient(circle_at_92%_82%,rgba(236,188,101,.12),transparent_28%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1920px] grid-cols-1 px-4 pb-0 pt-10 sm:px-6 sm:pt-12 lg:min-h-[320px] lg:grid-cols-[minmax(0,1.05fr)_minmax(500px,1.28fr)_minmax(230px,.62fr)] lg:items-center lg:gap-6 lg:px-10 lg:py-7 xl:min-h-[345px] xl:grid-cols-[minmax(0,1.08fr)_minmax(560px,1.32fr)_minmax(250px,.64fr)] xl:gap-8 xl:px-14 2xl:min-h-[365px] 2xl:px-20">
        {/* Copy */}
        <div className="relative z-30 mx-auto w-full max-w-[650px] text-center lg:mx-0 lg:max-w-[610px] lg:text-left">
          <p className="mb-2.5 text-[0.67rem] font-bold uppercase tracking-[0.3em] text-vet-richTeal sm:text-xs lg:mb-3">
            The human side
          </p>
          <h2
            id="human-side-title"
            className="font-display text-[clamp(2.65rem,10vw,4.7rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-vet-deepTeal lg:max-w-[14ch] lg:text-[clamp(3.25rem,3.65vw,4.35rem)]"
          >
            Pets are family.
            <span className="block">And family matters.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[39rem] text-[16px] leading-7 text-vet-body sm:text-[1.02rem] sm:leading-7 lg:mx-0 lg:mt-4 lg:max-w-[37rem] lg:text-[0.98rem] xl:text-[1.03rem]">
            Behind every patient is a person who loves them. We see the bond, we honor it, and we&apos;re here to support the whole family — always.
          </p>
          <span aria-hidden="true" className="mx-auto mt-5 block h-[3px] w-12 rounded-full bg-[#F47A27] lg:mx-0" />
        </div>

        {/* Pet stage */}
        <div className="relative z-10 mx-auto mt-7 h-[285px] w-full max-w-[680px] self-end sm:h-[330px] sm:max-w-[760px] lg:mt-0 lg:h-[292px] lg:max-w-[760px] xl:h-[318px] xl:max-w-[840px] 2xl:h-[338px]">
          <div
            aria-hidden="true"
            className="absolute bottom-[-7%] left-1/2 z-0 h-[74%] w-[106%] -translate-x-1/2 sm:w-[102%] lg:bottom-[-13%] lg:h-[79%] lg:w-[108%]"
          >
            <Image
              src={humanSide.blob}
              alt=""
              fill
              quality={90}
              sizes="(max-width: 639px) 680px, (max-width: 1023px) 760px, 840px"
              className="object-contain object-bottom opacity-95"
            />
          </div>

          <div className="absolute bottom-0 left-1/2 z-20 h-[88%] w-[108%] -translate-x-1/2 sm:h-[92%] sm:w-[105%] lg:left-[47%] lg:h-[94%] lg:w-[110%] xl:h-[96%] xl:w-[112%]">
            <Image
              src={humanSide.dog}
              alt="Beagle resting comfortably at home"
              fill
              quality={90}
              sizes="(max-width: 639px) 680px, (max-width: 1023px) 760px, 900px"
              className="object-contain object-bottom drop-shadow-[0_20px_28px_rgba(10,78,82,.13)]"
            />
          </div>

          {/* On mobile the badge stays left of the face; on desktop it sits behind the dog's right shoulder/head area. */}
          <div className="absolute left-[2%] top-[-4%] z-10 h-[108px] w-[108px] sm:left-[5%] sm:top-[-2%] sm:h-[132px] sm:w-[132px] lg:left-auto lg:right-[-2%] lg:top-[-7%] lg:h-[146px] lg:w-[146px] xl:right-[-3%] xl:h-[164px] xl:w-[164px]">
            <Image
              src={humanSide.badge}
              alt="Same Love New Possibilities"
              fill
              quality={90}
              sizes="164px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Quote */}
        <div className="relative z-30 mx-auto flex w-full max-w-[380px] flex-col items-center pb-10 pt-5 text-center lg:mx-0 lg:ml-auto lg:max-w-[300px] lg:items-center lg:pb-0 lg:pt-0 xl:max-w-[325px]">
          <p className="max-w-[10ch] font-display text-[clamp(2rem,8vw,3rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-vet-deepTeal lg:text-[clamp(2.15rem,2.3vw,2.85rem)]">
            Better days happen at home.
          </p>
          <span aria-hidden="true" className="mt-4 block h-[3px] w-11 rounded-full bg-[#F47A27]" />
        </div>
      </div>
    </section>
  );
}
