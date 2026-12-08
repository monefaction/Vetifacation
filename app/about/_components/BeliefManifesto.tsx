import Image from "next/image";
import { AboutShell } from "./AboutPrimitives";
import { principles } from "./aboutData";

const beliefVisuals = [
  { icon: "/images/about/beliefs/belief-listen-ear.webp", tone: "#E8F6FD", summary: "We start with your story." },
  { icon: "/images/about/beliefs/belief-look-search.webp", tone: "#EAF7F2", summary: "We seek the bigger picture." },
  { icon: "/images/about/beliefs/belief-understand-document.webp", tone: "#FFF0D8", summary: "We speak your language." },
  { icon: "/images/about/beliefs/belief-individual-heart.webp", tone: "#FFF3E8", summary: "Every pet is unique." },
  { icon: "/images/about/beliefs/belief-decisions-people.webp", tone: "#EEF4E7", summary: "We’re here, always." },
] as const;

export default function BeliefManifesto() {
  return (
    <section id="our-beliefs" className="relative overflow-hidden bg-[#FBF6EC] py-9 sm:py-10 lg:flex lg:min-h-[calc(100svh-88px)] lg:items-center lg:py-14">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#F47A27] to-transparent" aria-hidden="true" />
      <AboutShell className="max-w-[1800px]">
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.3em] text-vet-richTeal sm:text-xs">OUR BELIEFS</p>
          <h2 className="mt-2 text-[clamp(2rem,5.7vw,3.6rem)] leading-[0.98] tracking-[-0.035em] text-vet-deepTeal">
            Five principles guide everything we do.
          </h2>
        </header>

        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {principles.map((item, index) => {
            const visual = beliefVisuals[index];
            return (
              <article
                key={item.number}
                className="relative flex min-h-[184px] w-[78vw] max-w-[310px] shrink-0 snap-center flex-col items-center justify-center rounded-[1.2rem] border border-white/90 px-4 py-5 text-center shadow-[0_12px_30px_rgba(4,77,80,0.06)] sm:w-[44vw] md:w-auto md:max-w-none lg:min-h-[250px] xl:min-h-[270px]"
                style={{ backgroundColor: visual.tone }}
              >
                <div className="relative h-12 w-14 sm:h-14 sm:w-16 lg:h-16 lg:w-[4.5rem]">
                  <Image src={visual.icon} alt="" fill sizes="64px" quality={90} className="object-contain" aria-hidden="true" />
                </div>
                <h3 className="mt-3 max-w-[14rem] text-[1.28rem] leading-[1.02] tracking-[-0.02em] text-vet-deepTeal sm:text-[1.42rem] lg:text-[1.42rem] xl:text-[1.55rem]">
                  {item.title.replace(/\.$/, "")}
                </h3>
                <p className="mt-2 text-[15px] leading-5 text-vet-body/90 sm:text-[0.84rem] lg:text-[0.92rem] lg:leading-6">{visual.summary}</p>
                <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-[3px] w-10 -translate-x-1/2 rounded-t-full bg-[#F47A27]" />
              </article>
            );
          })}
        </div>
      </AboutShell>
    </section>
  );
}
