import Image from "next/image";
import { AboutEyebrow, AboutShell } from "./AboutPrimitives";

const contextItems = [
  {
    key: "MOVE",
    description: "How they move in their space",
    icon: "/images/about/home-context/move-home.webp",
    iconClassName: "bg-vet-sage/[0.14]",
  },
  {
    key: "REST",
    description: "How they rest and feel safe",
    icon: "/images/about/home-context/rest-moon.webp",
    iconClassName: "bg-vet-sky/70",
  },
  {
    key: "EAT",
    description: "How they eat and drink",
    icon: "/images/about/home-context/eat-bowl.webp",
    iconClassName: "bg-vet-sage/[0.14]",
  },
  {
    key: "CONNECT",
    description: "How they interact with their people",
    icon: "/images/about/home-context/connect-heart.webp",
    iconClassName: "bg-[#F47A27]/10",
  },
  {
    key: "LIVE",
    description: "A fuller, happier life at home",
    icon: "/images/about/home-context/live-leaf.webp",
    iconClassName: "bg-vet-sage/[0.14]",
  },
] as const;

export default function HomeContextExperience() {
  return (
    <section
      aria-labelledby="home-context-title"
      className="relative overflow-hidden border-y border-vet-richTeal/10 bg-vet-ivory py-10 sm:py-12 lg:py-14 xl:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[3px] w-20 -translate-x-1/2 rounded-full bg-[#F47A27] sm:w-24"
      />

      <AboutShell>
        <header className="mx-auto max-w-3xl text-center">
          <AboutEyebrow className="mb-2.5 sm:mb-3">THE HOME CONTEXT</AboutEyebrow>
          <h2
            id="home-context-title"
            className="mx-auto max-w-[18ch] text-center text-[clamp(2.15rem,5.4vw,4.45rem)] leading-[0.94] tracking-[-0.035em] text-vet-deepTeal"
          >
            A clearer picture. <span className="block">A healthier life.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-[15.5px] leading-6 text-vet-body sm:mt-4 sm:text-base sm:leading-7 lg:text-[1.05rem]">
            At home, we see what really matters.
          </p>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-1 w-12 rounded-full bg-[#F47A27] sm:mt-5 sm:w-14"
          />
        </header>

        <div className="mx-auto mt-7 grid max-w-[1320px] grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:mt-8 sm:gap-3 md:grid-cols-3 lg:mt-9 lg:grid-cols-5 lg:gap-0">
          {contextItems.map((item, index) => (
            <article
              key={item.key}
              className={`group relative flex min-h-[158px] flex-col items-center justify-center rounded-[1.35rem] border border-vet-richTeal/10 bg-white/[0.76] px-4 py-5 text-center shadow-[0_8px_28px_rgba(17,74,75,0.045)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-vet-richTeal/20 hover:shadow-[0_14px_34px_rgba(17,74,75,0.08)] sm:min-h-[170px] sm:px-5 lg:min-h-[194px] lg:rounded-none lg:border-y-0 lg:border-r-0 lg:bg-transparent lg:shadow-none lg:hover:shadow-none ${
                index === 0 ? "lg:border-l-0" : "lg:border-l lg:border-vet-richTeal/[0.15]"
              } ${index === 4 ? "min-[360px]:col-span-2 min-[360px]:mx-auto min-[360px]:w-[calc(50%-0.3125rem)] md:col-span-1 md:mx-0 md:w-auto" : ""}`}
            >
              <span
                className={`relative mb-3.5 flex h-14 w-14 items-center justify-center rounded-full ring-1 ring-vet-richTeal/[0.08] sm:h-16 sm:w-16 ${item.iconClassName}`}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={1254}
                  height={1254}
                  quality={90}
                  sizes="64px"
                  className="h-8 w-8 object-contain sm:h-9 sm:w-9 lg:h-10 lg:w-10"
                />
              </span>

              <h3 className="text-[0.76rem] font-bold uppercase tracking-[0.2em] text-vet-deepTeal sm:text-[0.8rem] lg:text-[0.82rem]">
                {item.key}
              </h3>
              <p className="mt-1.5 max-w-[15rem] text-[15.5px] leading-[1.5] text-vet-body sm:text-[0.86rem] lg:max-w-[12rem] lg:text-[0.88rem]">
                {item.description}
              </p>

              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-1/2 h-[3px] -translate-x-1/2 rounded-full transition-all duration-300 group-hover:w-12 ${
                  item.key === "CONNECT" ? "w-9 bg-[#F47A27]" : "w-0 bg-vet-richTeal"
                }`}
              />
            </article>
          ))}
        </div>
      </AboutShell>
    </section>
  );
}
