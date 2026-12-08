import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";

const signals = [
  {
    image: "/images/hospice/planning/planning-serious-illness-stethoscope.webp",
    alt: "Stethoscope icon",
    title: "Serious or Progressive Illness",
    text: "A condition that is continuing to change despite treatment.",
  },
  {
    image: "/images/hospice/planning/planning-chronic-disease-bars.webp",
    alt: "Progress chart icon",
    title: "Chronic Disease",
    text: "A long-term condition affecting comfort, appetite, mobility, energy, or daily life.",
  },
  {
    image: "/images/hospice/planning/planning-multiple-conditions-heart.webp",
    alt: "Heart health icon",
    title: "Multiple Medical Conditions",
    text: "When several diagnoses, medications, or symptoms must be balanced together.",
  },
  {
    image: "/images/hospice/planning/planning-age-decline-paw.webp",
    alt: "Paw icon",
    title: "Significant Age-Related Decline",
    text: "When aging is accompanied by meaningful changes in daily function or comfort.",
  },
  {
    image: "/images/hospice/planning/planning-reduced-mobility.webp",
    alt: "Mobility support icon",
    title: "Reduced Mobility",
    text: "When standing, walking, toileting, stairs, or changing position has become difficult.",
  },
  {
    image: "/images/hospice/planning/planning-repeated-crises-alert.webp",
    alt: "Medical alert icon",
    title: "Repeated Medical Crises",
    text: "When periods of stability are increasingly interrupted by major setbacks.",
  },
  {
    image: "/images/hospice/planning/planning-treatment-goals-target.webp",
    alt: "Treatment goals target icon",
    title: "A Change in Treatment Goals",
    text: "When the focus is beginning to move from disease control toward comfort.",
  },
  {
    image: "/images/hospice/planning/planning-uncertainty-question.webp",
    alt: "Question mark icon",
    title: "Uncertainty",
    text: "Sometimes the biggest reason to begin is simply not knowing what the right thing is anymore.",
  },
];

export default function WhenToStart() {
  return (
    <section
      id="hospice-planning"
      aria-labelledby="hospice-planning-title"
      className="relative isolate overflow-hidden bg-[#F27927] lg:min-h-[clamp(650px,46vw,760px)]"
    >
      <ViewportImage
        media="(min-width: 1024px)"
        src="/images/hospice/planning/planning-botanical-background.webp"
        alt=""
        fill
        priority={false}
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover object-center"
      />

      {/* Desktop composition refined to match the supplied reference without overlap. */}
      <div className="relative mx-auto hidden h-full w-full max-w-[1680px] lg:block lg:min-h-[clamp(650px,46vw,760px)]">
        <header className="absolute left-1/2 top-[5.4%] z-20 w-[76%] -translate-x-1/2 text-center text-[#FFF8EF]">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-11 bg-[#FFF8EF]/85" />
            <p className="font-subheading text-[clamp(10px,.84vw,14px)] font-extrabold uppercase tracking-[.35em]">
              You don&apos;t have to wait for the worst day
            </p>
            <span aria-hidden="true" className="h-px w-11 bg-[#FFF8EF]/85" />
          </div>

          <h2
            id="hospice-planning-title"
            className="mx-auto mt-3 max-w-[1120px] font-display text-[clamp(3.3rem,4.65vw,4.95rem)] font-semibold leading-[.94] tracking-[-.035em]"
          >
            Hospice Planning Can Begin Before a Crisis.
          </h2>

          <p className="mx-auto mt-3 max-w-[920px] text-[clamp(14px,1.12vw,19px)] font-semibold leading-[1.35]">
            You may want to discuss hospice or palliative support when your pet is living with:
          </p>
        </header>

        <div className="pointer-events-none absolute right-[4.6%] top-[5.8%] z-20 rotate-[-7deg] text-right text-[#FFF5EA]">
          <p className="font-subheading text-[clamp(18px,1.5vw,28px)] font-bold uppercase leading-[.95] tracking-[.03em]">
            Kinder
            <br />
            Days
            <br />
            Still
            <br />
            Count
          </p>
          <span className="mt-1 block text-[clamp(20px,1.6vw,30px)] leading-none">♡</span>
        </div>

        <div className="absolute left-[4.5%] right-[4.5%] top-[31%] z-20 grid grid-cols-4 gap-[clamp(12px,1vw,18px)]">
          {signals.map((signal) => (
            <article
              key={signal.title}
              className="group flex h-[clamp(190px,13vw,218px)] flex-col items-center justify-start rounded-[1.1rem] border border-[#E4D7C8] bg-[#FFF8EF] px-[clamp(14px,1.15vw,20px)] py-[clamp(15px,1.2vw,20px)] text-center shadow-[0_10px_22px_rgba(105,55,20,.10)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative grid h-[clamp(48px,4vw,66px)] w-[clamp(48px,4vw,66px)] place-items-center">
                <ViewportImage
                  media="(min-width: 1024px)"
                  src={signal.image}
                  alt={signal.alt}
                  width={110}
                  height={110}
                  sizes="66px"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              <h3 className="mt-[clamp(8px,.7vw,12px)] font-display text-[clamp(1.18rem,1.35vw,1.48rem)] font-semibold leading-[1.02] text-[#084E57]">
                {signal.title}
              </h3>

              <p className="mt-[clamp(8px,.68vw,12px)] max-w-[24ch] text-[clamp(11px,.8vw,14px)] font-semibold leading-[1.32] text-[#315F62]">
                {signal.text}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile composition uses normal document flow to prevent any overlap. */}
      <div className="relative mx-auto w-full max-w-[941px] overflow-hidden px-3 pb-5 pt-6 sm:px-4 sm:pb-6 sm:pt-7 lg:hidden">
        <ViewportImage
          media="(max-width: 1023px)"
          src="/images/hospice/planning/planning-mobile-background.webp"
          alt=""
          fill
          priority={false}
          sizes="(max-width: 639px) calc(100vw - 24px), (max-width: 972px) calc(100vw - 32px), 941px"
          className="pointer-events-none -z-20 object-cover object-center"
        />

        <header className="relative z-20 mx-auto max-w-[760px] px-2 text-center text-[#FFF8EF]">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="text-xs leading-none">↔</span>
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.21em] min-[380px]:text-[10px] sm:text-[11px]">
              You don&apos;t have to wait for the worst day
            </p>
            <span aria-hidden="true" className="text-xs leading-none">↔</span>
          </div>

          <h2
            id="hospice-planning-title-mobile"
            className="mx-auto mt-2 max-w-[13ch] font-display text-[clamp(2rem,8vw,3.35rem)] font-semibold leading-[.94] tracking-[-.035em]"
          >
            Hospice Planning Can Begin Before a Crisis.
          </h2>

          <p className="mx-auto mt-2 max-w-[25ch] text-[13.5px] font-semibold leading-[1.25] min-[380px]:text-[12px] sm:max-w-[32ch] sm:text-[14px]">
            You may want to discuss hospice or palliative support when your pet is living with:
          </p>
        </header>

        <div className="relative z-20 mx-auto mt-4 flex w-full max-w-[340px] items-start justify-center sm:mt-5 sm:max-w-[430px]">
          <div className="pointer-events-none absolute right-0 top-2 rotate-[-6deg] text-right text-[#FFF5EA] sm:right-2 sm:top-3">
            <p className="font-subheading text-[12px] font-bold uppercase leading-[.95] tracking-[.03em] min-[380px]:text-[13px] sm:text-[16px]">
              Kinder<br/>Days<br/>Still<br/>Count
            </p>
            <span className="mt-1 block text-[16px] leading-none sm:text-[19px]">♡</span>
          </div>

          <div className="w-[165px] min-[380px]:w-[178px] sm:w-[220px]">
            <Image
              src="/images/hospice/planning/planning-dog.webp"
              alt="Bernese mountain dog"
              width={1062}
              height={1416}
              sizes="(max-width: 639px) 178px, 220px"
              className="h-auto w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(87,41,14,.18)]"
            />
          </div>
        </div>

        <div className="relative z-10 mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3">
          {signals.map((signal) => (
            <article
              key={signal.title}
              className="flex min-h-[182px] flex-col items-center rounded-[1.15rem] border border-[#E4D7C8] bg-[#FFF8EF] px-3 py-4 text-center shadow-[0_8px_20px_rgba(105,55,20,.10)] sm:min-h-[202px] sm:px-4 sm:py-5"
            >
              <div className="relative grid h-[48px] w-[48px] place-items-center min-[380px]:h-[50px] min-[380px]:w-[50px] sm:h-[58px] sm:w-[58px]">
                <ViewportImage
                  media="(max-width: 1023px)"
                  src={signal.image}
                  alt={signal.alt}
                  width={110}
                  height={110}
                  sizes="58px"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <h3 className="mt-2 font-display text-[.98rem] font-semibold leading-[1.02] text-[#084E57] min-[380px]:text-[1.08rem] sm:text-[1.27rem]">
                {signal.title}
              </h3>

              <p className="mt-2 max-w-[20ch] text-[12.5px] font-semibold leading-[1.3] text-[#315F62] min-[380px]:text-[10.5px] sm:max-w-[24ch] sm:text-[13px] sm:leading-[1.32]">
                {signal.text}
              </p>
            </article>
          ))}
        </div>

        <div className="relative z-20 -mx-3 mt-3 sm:-mx-4 sm:mt-4">
          <Image
            src="/images/hospice/planning/planning-crisis-note.webp"
            alt="You do not need to wait for a crisis to ask these questions."
            width={1958}
            height={350}
            sizes="(max-width: 639px) 100vw, (max-width: 972px) 100vw, 973px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
