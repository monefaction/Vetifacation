import Image from "next/image";
import { AboutShell } from "./AboutPrimitives";

const clinicalItems = [
  { word: "10+", asset: "/images/about/clinical-foundation/clinical-10-plus.webp", assetClass: "h-[52px] sm:h-[58px] lg:h-[54px] xl:h-[60px]", copy: "Years of experience in complex, home-based veterinary care." },
  { word: "COMPLEX", asset: "/images/about/clinical-foundation/clinical-complex.webp", assetClass: "h-[36px] sm:h-[40px] lg:h-[39px] xl:h-[43px]", copy: "Experienced in challenging and multi-system medical conditions." },
  { word: "SENIOR", asset: "/images/about/clinical-foundation/clinical-senior.webp", assetClass: "h-[36px] sm:h-[40px] lg:h-[39px] xl:h-[43px]", copy: "Compassionate expertise in geriatric and end-of-life care." },
  { word: "CHRONIC", asset: "/images/about/clinical-foundation/clinical-chronic.webp", assetClass: "h-[36px] sm:h-[40px] lg:h-[39px] xl:h-[43px]", copy: "Long-term support for ongoing health and better tomorrows." },
] as const;

export default function ClinicalFoundation() {
  return (
    <section aria-labelledby="clinical-foundation-title" className="relative isolate overflow-hidden bg-vet-deepTeal text-vet-cream">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[#F47A27]" aria-hidden="true" />
      <AboutShell className="relative z-10 py-8 sm:py-9 lg:py-8 xl:py-9">
        <h2 id="clinical-foundation-title" className="sr-only">A strong clinical foundation</h2>
        <div className="grid gap-3 min-[380px]:grid-cols-2 sm:gap-4 lg:grid-cols-[1.08fr_repeat(4,minmax(0,1fr))] lg:gap-0">
          <div className="min-[380px]:col-span-2 lg:col-span-1">
            <div className="flex h-full min-h-[120px] flex-col items-center justify-center text-center lg:min-h-[168px] lg:items-start lg:pr-8 lg:text-left">
              <div className="relative h-[78px] w-full max-w-[250px] lg:h-[82px] lg:max-w-[215px] xl:h-[90px] xl:max-w-[235px]">
                <Image src="/images/about/clinical-foundation/clinical-foundation-label.webp" alt="A strong clinical foundation" fill quality={90} sizes="(max-width: 1023px) 250px, 235px" className="object-contain object-center lg:object-left" />
              </div>
              <span className="mt-2 h-[3px] w-12 rounded-full bg-[#F47A27]" aria-hidden="true" />
            </div>
          </div>

          {clinicalItems.map((item) => (
            <article key={item.word} className="relative flex min-h-[150px] flex-col justify-center rounded-[1.15rem] border border-vet-cream/10 bg-white/[0.055] px-5 py-5 min-[380px]:min-h-[160px] lg:min-h-[168px] lg:rounded-none lg:border-0 lg:border-l lg:border-vet-cream/20 lg:bg-transparent lg:px-7 lg:py-4 xl:px-9">
              <span className="absolute left-5 top-0 h-[3px] w-10 rounded-b-full bg-[#F47A27] lg:hidden" aria-hidden="true" />
              <div className={`relative w-full max-w-[230px] ${item.assetClass}`}>
                <Image src={item.asset} alt={item.word} fill quality={90} sizes="(max-width: 1023px) 220px, 210px" className="object-contain object-left" />
              </div>
              <p className="mt-2.5 max-w-[16rem] text-[15px] leading-[1.5] text-vet-cream/90 sm:text-[0.86rem] lg:text-[0.84rem] lg:leading-[1.58] xl:text-[0.88rem]">{item.copy}</p>
            </article>
          ))}
        </div>
      </AboutShell>
    </section>
  );
}
