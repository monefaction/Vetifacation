import { pharmacyLink } from "@/config/external-links";
import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { ArrowRight, PawPrint } from "lucide-react";

const pharmacyCards = [
  {
    src: "/images/home/pharmacy/05_prescription_medication_food_card.webp",
    mobileSrc: "/images/home/pharmacy/mobile/01-prescription-medication-food.webp",
    mobileCropTop: 55,
    mobileCropHeight: 1298,
    alt: "Prescription Medication & Food — veterinarian-prescribed medications and therapeutic nutrition.",
    cropTop: 116,
    cropHeight: 771,
  },
  {
    src: "/images/home/pharmacy/06_nonprescription_medication_food_card.webp",
    mobileSrc: "/images/home/pharmacy/mobile/02-nonprescription-medication-food.webp",
    mobileCropTop: 44,
    mobileCropHeight: 1316,
    alt: "Nonprescription Medication & Food — selected pet-care products and everyday nutrition.",
    cropTop: 23,
    cropHeight: 850,
  },
  {
    src: "/images/home/pharmacy/07_supplements_card.webp",
    mobileSrc: "/images/home/pharmacy/mobile/03-supplements.webp",
    mobileCropTop: 43,
    mobileCropHeight: 1312,
    alt: "Supplements — supportive products for mobility, digestion, skin and coat health, senior care, and wellness.",
    cropTop: 131,
    cropHeight: 756,
  },
  {
    src: "/images/home/pharmacy/08_compounded_medications_card.webp",
    mobileSrc: "/images/home/pharmacy/mobile/04-compounded-medications.webp",
    mobileCropTop: 36,
    mobileCropHeight: 1331,
    alt: "Compounded Medications — customized medication formulations when medically appropriate.",
    cropTop: 114,
    cropHeight: 666,
  },
] as const;

export default function HomePharmacy() {
  return (
    <section
      id="pharmacy"
      aria-labelledby="home-pharmacy-title"
      className="relative isolate overflow-hidden bg-[#FBF7EC] py-10 sm:py-12 lg:py-14 xl:py-16"
    >
      <Image
        src="/images/home/pharmacy/01_pharmacy_background.webp"
        alt=""
        fill
        loading="lazy"
        fetchPriority="low"
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-center opacity-95"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[94rem] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-[78rem] text-center">
          <div className="flex items-center justify-center gap-3 text-[#F05F2B] sm:gap-4">
            <span className="h-px w-8 bg-[#F05F2B]/75 sm:w-12" aria-hidden="true" />
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.23em] sm:text-xs lg:text-sm">
              Vetifaction Pharmacy
            </p>
            <span className="h-px w-8 bg-[#F05F2B]/75 sm:w-12" aria-hidden="true" />
          </div>

          <h2
            id="home-pharmacy-title"
            className="mx-auto mt-3 max-w-[74rem] font-display text-[clamp(2.25rem,5vw,4.9rem)] leading-[0.96] tracking-[-0.035em] text-[#0B1631]"
          >
            Everything Your Pet Needs, All in One Place.
          </h2>

          <p className="mx-auto mt-4 max-w-[70rem] font-body text-[clamp(1rem,1.45vw,1.35rem)] leading-[1.45] text-[#315E7A]">
            Your pet’s care often continues beyond the veterinary visit. Vetifaction Pharmacy makes it easier to access
            medications, nutrition, supplements, and customized formulations that support your pet’s ongoing care —
            without the need for unnecessary extra trips.
          </p>

          <div className="mx-auto mt-5 flex max-w-[54rem] items-center justify-center gap-4 rounded-2xl border border-[#F3D7BB]/75 bg-[#FFF0DE]/85 px-5 py-3.5 shadow-[0_10px_30px_rgba(34,77,74,.06)] backdrop-blur-[2px] sm:px-7">
            <PawPrint className="h-7 w-7 shrink-0 fill-[#FF6E1E] text-[#FF6E1E] sm:h-8 sm:w-8" aria-hidden="true" />
            <span className="h-9 w-px shrink-0 bg-[#F05F2B]/75" aria-hidden="true" />
            <p className="text-left font-display text-[clamp(1rem,2vw,1.42rem)] leading-snug text-[#13243A]">
              Thoughtful veterinary care, with the products your pet needs close at hand.
            </p>
          </div>

          <p className="mx-auto mt-3 max-w-[62rem] text-[15.5px] leading-6 text-[#315E7A] sm:text-base lg:text-lg">
            From everyday care products to more specialized medication needs, Vetifaction helps make the next step
            simpler and more convenient for pet families.
          </p>

          <Link
            href={pharmacyLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto mt-4 inline-flex min-h-[3.5rem] items-center justify-center gap-3 rounded-full bg-gradient-to-b from-[#FF8A2B] to-[#FF5E17] px-7 py-3.5 font-display text-lg text-white shadow-[0_14px_28px_rgba(244,122,39,.23)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(244,122,39,.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6A70] focus-visible:ring-offset-2 sm:min-w-[24rem] sm:text-xl"
          >
            <span>Shop Vetifaction Pharmacy</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>

          <p className="mx-auto mt-3 max-w-[58rem] text-[13.5px] leading-5 text-[#53748A] sm:text-xs md:text-sm">
            Prescription and compounded medications require appropriate veterinary authorization. Product availability may vary.
            If the pharmacy link is unavailable, <Link href="/contact" className="font-semibold underline underline-offset-2">contact Vetifaction for pharmacy assistance</Link>.
          </p>
        </div>

        {/* Mobile uses the dedicated portrait card artwork supplied for phone screens. */}
        <div className="mx-auto mt-2 grid max-w-[31rem] grid-cols-1 gap-y-3 md:hidden">
          {pharmacyCards.map((card) => {
            const mobileSourceHeight = 1402;
            const mobileTopOffset = (card.mobileCropTop / card.mobileCropHeight) * 100;
            const mobileImageHeight = (mobileSourceHeight / card.mobileCropHeight) * 100;

            return (
              <article
                key={card.mobileSrc}
                className="relative overflow-hidden"
                style={{ aspectRatio: `1122 / ${card.mobileCropHeight}` }}
              >
                <ViewportImage
                  media="(max-width: 767px)"
                  src={card.mobileSrc}
                  alt={card.alt}
                  width={1122}
                  height={1402}
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 527px) calc(100vw - 32px), 496px"
                  className="absolute left-0 w-full max-w-none object-contain"
                  style={{
                    top: `-${mobileTopOffset}%`,
                    height: `${mobileImageHeight}%`,
                  }}
                />
              </article>
            );
          })}
        </div>

        {/* Tablet and desktop retain the approved existing card treatment unchanged. */}
        <div className="mx-auto mt-6 hidden max-w-[86rem] grid-cols-2 gap-x-3 gap-y-0 md:grid lg:gap-x-3.5">
          {pharmacyCards.map((card, index) => {
            const sourceHeight = 887;
            const topOffset = (card.cropTop / card.cropHeight) * 100;
            const imageHeight = (sourceHeight / card.cropHeight) * 100;

            return (
              <article
                key={card.src}
                className={`group relative overflow-hidden rounded-[1.9rem] transition duration-300 hover:-translate-y-1 ${index === 0 ? "lg:top-8" : ""}`}
                style={{ aspectRatio: `1774 / ${card.cropHeight}` }}
              >
                <ViewportImage
                  media="(min-width: 768px)"
                  src={card.src}
                  alt={card.alt}
                  width={1774}
                  height={887}
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 1023px) calc(50vw - 24px), 680px"
                  className="absolute left-0 w-full max-w-none object-contain drop-shadow-[0_14px_24px_rgba(31,81,77,.08)] transition-transform duration-500 group-hover:scale-[1.015]"
                  style={{
                    top: `-${topOffset}%`,
                    height: `${imageHeight}%`,
                  }}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
