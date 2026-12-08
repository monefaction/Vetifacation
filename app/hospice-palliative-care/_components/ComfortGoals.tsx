import Image from "next/image";

const goals = [
  {
    image: "/images/hospice/comfort-goals/comfort-heart.webp",
    alt: "Heart icon representing comfort",
    title: "Comfort",
    text: "Keeping pain, nausea, anxiety, and other symptoms as well controlled as possible.",
    tone: "bg-[#FFF7ED]",
  },
  {
    image: "/images/hospice/comfort-goals/daily-enjoyment-bowl.webp",
    alt: "Food bowl icon representing daily enjoyment",
    title: "Daily Enjoyment",
    text: "Supporting interest in food, surroundings, people, and favorite activities.",
    tone: "bg-[#F3FBF9]",
  },
  {
    image: "/images/hospice/comfort-goals/independence-home.webp",
    alt: "Home icon representing independence",
    title: "Independence",
    text: "Helping your pet maintain as much comfort and function as possible.",
    tone: "bg-[#F5FAF4]",
  },
  {
    image: "/images/hospice/comfort-goals/dignity-paw.webp",
    alt: "Paw icon representing dignity",
    title: "Dignity",
    text: "Respecting your pet as an individual, with comfort, privacy, and compassion.",
    tone: "bg-[#F4FAFC]",
  },
  {
    image: "/images/hospice/comfort-goals/family-support-people.webp",
    alt: "People icon representing family support",
    title: "Family Support",
    text: "Giving you guidance, clear information, and emotional support along the way.",
    tone: "bg-[#FFF9EC]",
  },
];

export default function ComfortGoals() {
  return (
    <section
      id="comfort-care-goals"
      aria-labelledby="comfort-care-goals-title"
      className="relative isolate overflow-hidden bg-[#FFFDF8] py-9 sm:py-10 lg:py-10 xl:py-11"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#DDF3EF]/55 blur-xl md:blur-3xl" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFE8C9]/55 blur-xl md:blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <header className="mx-auto max-w-[72rem] text-center">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#F27927] sm:text-[10px] lg:text-[11px]">
            The real goal of comfort care
          </p>
          <h2
            id="comfort-care-goals-title"
            className="mx-auto mt-1.5 max-w-[64rem] font-display text-[clamp(2.1rem,7.2vw,3.15rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#084E57] lg:text-[clamp(2.8rem,3.9vw,4rem)]"
          >
            More Time Is Not the Only Measure.
          </h2>
          <p className="mx-auto mt-2 max-w-[54rem] text-[14.5px] font-semibold leading-[1.45] text-[#41676A] sm:text-[13px] lg:text-[14px]">
            For many families, the goal is not simply to extend time. It is to protect the quality of the time that remains.
          </p>
          <p className="mx-auto mt-0.5 max-w-[46rem] text-[14.5px] leading-[1.4] text-[#5A7779] sm:text-[13px] lg:text-[14px]">
            We may consider:
          </p>
        </header>

        <div className="relative mt-5 sm:mt-6 lg:mt-7 lg:min-h-[290px] xl:min-h-[320px]">
          <div className="min-w-0 lg:pr-[clamp(280px,25vw,395px)] xl:pr-[clamp(340px,26vw,430px)]">
            <div className="grid gap-2.5 min-[500px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-2.5 xl:gap-3">
              {goals.map((goal) => (
                <article
                  key={goal.title}
                  className={`group flex min-h-[174px] flex-col items-center rounded-[1.35rem] border border-[#0B5961]/8 ${goal.tone} px-3 py-3.5 text-center shadow-[0_8px_24px_rgba(20,85,88,0.055)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,85,88,0.09)] sm:min-h-[184px] sm:px-4 sm:py-4 lg:min-h-[192px] lg:px-2.5 lg:py-3.5 xl:min-h-[204px] xl:px-3.5 xl:py-4`}
                >
                  <div className="relative grid h-[52px] w-[52px] place-items-center sm:h-[58px] sm:w-[58px] lg:h-[52px] lg:w-[52px] xl:h-[60px] xl:w-[60px]">
                    <Image
                      src={goal.image}
                      alt={goal.alt}
                      width={420}
                      height={420}
                      sizes="60px"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>

                  <h3 className="mt-2 font-display text-[1.28rem] font-semibold leading-[1] text-[#084E57] sm:text-[1.4rem] lg:text-[1.18rem] xl:text-[1.32rem]">
                    {goal.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] font-semibold leading-[1.38] text-[#41676A] sm:text-[12.5px] lg:text-[12px] xl:text-[12px]">
                    {goal.text}
                  </p>
                </article>
              ))}
            </div>

            <div
              data-meaningful-days-wrap
              className="mx-auto mt-3.5 w-full max-w-[720px] border-0 bg-transparent p-0 shadow-none outline-none lg:mt-4 lg:max-w-[690px] xl:max-w-[760px]"
            >
              <Image
                src="/images/hospice/comfort-goals/meaningful-days-goal.webp"
                alt="Meaningful Days. That's the Goal."
                width={1706}
                height={316}
                sizes="(max-width: 1023px) 92vw, 760px"
                className="mx-auto h-auto max-h-[78px] w-auto max-w-full border-0 bg-transparent object-contain shadow-none outline-none sm:max-h-[86px] lg:max-h-[72px] xl:max-h-[82px]"
              />
            </div>
          </div>

          <aside className="relative mx-auto mt-4 h-[280px] w-full max-w-[460px] sm:h-[325px] lg:absolute lg:bottom-[-4px] lg:right-[-12px] lg:mt-0 lg:h-[330px] lg:w-[clamp(285px,25vw,395px)] lg:max-w-none xl:right-[-8px] xl:h-[365px] xl:w-[clamp(340px,26vw,430px)]">
            <div aria-hidden="true" className="absolute inset-x-[7%] bottom-[1%] h-[78%] rounded-[48%_52%_46%_54%/56%_44%_56%_44%] bg-[#D7F0EC]/58" />
            <div aria-hidden="true" className="absolute right-[7%] top-[7%] h-14 w-14 rounded-full bg-[#F27927]/10 sm:h-16 sm:w-16 lg:h-14 lg:w-14" />
            <div className="relative z-10 h-full w-full">
              <Image
                src="/images/hospice/comfort-goals/hospice-palliative-care-german-shepherd-cat.webp"
                alt="German shepherd dog and cat resting closely together"
                fill
                sizes="(max-width: 639px) 94vw, (max-width: 1023px) 460px, 430px"
                data-hospice-parallax="0.16"
                className="object-contain object-bottom scale-[1.04] drop-shadow-[0_22px_34px_rgba(80,58,30,0.16)] lg:scale-[1.08]"
              />
            </div>
          </aside>
        </div>
      </div>

    </section>
  );
}
