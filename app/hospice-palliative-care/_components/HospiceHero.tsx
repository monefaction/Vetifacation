import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";

const questions = [
  "Is my pet comfortable?",
  "Are we still helping?",
  "What changes should I watch for?",
  "How do I know when their quality of life is changing?",
  "What should we do if there is a crisis?",
];

const trustPoints = [
  {
    title: "In the comfort of home",
    icon: "/images/hospice/hero/icon-comfort-home.webp",
  },
  {
    title: "Personalized care plans",
    icon: "/images/hospice/hero/icon-personalized-care.webp",
  },
  {
    title: "Support for the whole family",
    icon: "/images/hospice/hero/icon-family-support.webp",
  },
  {
    title: "Compassionate at every step",
    icon: "/images/hospice/hero/icon-compassionate-step.webp",
  },
];

export default function HospiceHero() {
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="relative isolate overflow-hidden border-b border-vet-deepTeal/10 bg-[#fffaf0]">
      {/* Reference-matched warm editorial backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(circle_at_7%_15%,rgba(244,122,39,.12),transparent_19%),radial-gradient(circle_at_53%_12%,rgba(155,219,214,.20),transparent_24%),linear-gradient(105deg,#fffdf7_0%,#fffaf0_48%,#f4faf7_100%)]"
      />

      {/* Botanical framing follows the supplied hero reference without competing with the copy. */}
      <ViewportImage
        media="(min-width: 1024px)"
        src="/images/hospice/hero-v2/botanical-right.webp"
        alt=""
        width={1086}
        height={1448}
        sizes="330px"
        loading="eager"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 -z-10 hidden h-auto w-[285px] -scale-x-100 opacity-80 mix-blend-multiply lg:block xl:-bottom-20 xl:-left-20 xl:w-[330px]"
      />

      {/* Desktop photo stage: the supplied home-comfort image fills the right half and softly fades into the copy. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-20 hidden w-[58%] lg:block">
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.18) 8%, #000 23%, #000 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.18) 8%, #000 23%, #000 100%)",
          }}
        >
          <ViewportImage
            media="(min-width: 1024px)"
            src="/images/hospice/hero-v2/senior-dog-home.webp"
            alt="Senior golden retriever resting comfortably at home while being gently petted"
            fill
            priority
            sizes="58vw"
            className="object-cover object-[55%_50%] xl:object-[58%_50%]"
          />
        </div>
        <div className="absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-[#fffaf0] via-[#fffaf0]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#fffaf0]/95 via-[#fffaf0]/32 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1560px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
        <div className="relative min-h-0 pb-6 pt-6 sm:pb-7 sm:pt-8 lg:min-h-[555px] lg:pb-5 lg:pt-8 xl:min-h-[585px] xl:pt-10 2xl:min-h-[610px]">
          {/* Left copy column */}
          <div className="relative z-30 w-full lg:max-w-[52%] xl:max-w-[50%] 2xl:max-w-[48%]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-vet-orange sm:text-[11px] lg:text-xs xl:text-[13px]">
              Hospice &amp; palliative veterinary care
            </p>

            <h1 className="mt-2.5 max-w-[720px] font-display text-[clamp(2.55rem,11vw,4rem)] font-semibold leading-[0.94] tracking-[-0.035em] text-vet-deepTeal sm:text-[clamp(3.3rem,8vw,4.65rem)] lg:text-[clamp(3.8rem,4.6vw,5.35rem)] xl:text-[clamp(4.15rem,4.55vw,5.75rem)]">
              When the Goal Changes,
              <span className="block">Care Still Matters.</span>
            </h1>

            <p className="mt-4 max-w-[640px] text-[15px] font-medium leading-[1.58] text-vet-body sm:text-[14px] sm:leading-[1.65] lg:max-w-[610px] lg:text-[13.5px] xl:text-[14.5px]">
              A serious, progressive, or life-limiting illness can change the questions families face. Vetifaction provides in-home hospice and palliative veterinary care centered on your pet&apos;s comfort, dignity, medical needs, daily function, and your family&apos;s goals.
            </p>

            <div className="relative mt-4 max-w-[620px] sm:mt-5">
              <ul className="grid list-none gap-1.5 p-0 sm:gap-2 lg:gap-[7px]">
                {questions.map((question) => (
                  <li
                    key={question}
                    className="flex items-start gap-2 text-[14.5px] font-semibold leading-[1.4] text-vet-deepTeal sm:text-[13px] lg:text-[13px] xl:text-[13.5px]"
                  >
                    <CheckCircle2
                      className="mt-[1px] h-[17px] w-[17px] shrink-0 text-vet-richTeal sm:h-[18px] sm:w-[18px]"
                      aria-hidden="true"
                    />
                    <span>{question}</span>
                  </li>
                ))}
              </ul>

              <Image
                src="/images/hospice/hero-v2/orange-paw.webp"
                alt=""
                width={1254}
                height={1254}
                sizes="76px"
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-8 hidden h-auto w-[72px] opacity-45 md:block lg:right-[-8px] lg:top-5 lg:w-[76px] xl:right-2"
              />
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:mt-6">
              <Link
                href="/contact?intent=hospice-comfort-care"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-vet-orange px-5 py-2.5 text-center text-[11.5px] font-extrabold text-white shadow-[0_11px_26px_rgba(244,122,39,.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-vet-tangerine hover:shadow-[0_14px_30px_rgba(244,122,39,.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vet-orange sm:min-h-[48px] sm:px-6 sm:text-[12px] xl:min-h-[50px] xl:px-7 xl:text-[12.5px]"
              >
                Request a Comfort-Care Consultation
                <span aria-hidden="true" className="ml-2 text-base leading-none">
                  →
                </span>
              </Link>

              <a
                href={phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-vet-richTeal/70 bg-white/82 px-5 py-2.5 text-[11.5px] font-extrabold text-vet-deepTeal shadow-[0_8px_22px_rgba(18,63,61,.07)] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vet-richTeal sm:min-h-[48px] sm:px-6 sm:text-[12px] xl:min-h-[50px] xl:text-[12.5px]"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-vet-richTeal text-white">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Call Vetifaction
              </a>
            </div>

            <p className="mt-2.5 max-w-[610px] text-[12.5px] font-semibold leading-4 text-vet-muted sm:text-[12px] lg:text-[12.5px]">
              You do not need to know exactly what your pet needs before contacting us.
            </p>
          </div>

          {/* Desktop decorative message card, positioned over the calm open area in the supplied photo. */}
          <div className="pointer-events-none absolute right-[28.5%] top-[5.5%] z-20 hidden w-[225px] rotate-[-4deg] lg:block xl:right-[29%] xl:top-[6%] xl:w-[250px] 2xl:right-[30%] 2xl:w-[270px]">
            <ViewportImage
              media="(min-width: 1024px)"
              src="/images/hospice/hero-v2/still-cherished.webp"
              alt="Still cherished. Still close. Still cared for."
              width={1448}
              height={1086}
              loading="eager"
              sizes="270px"
              className="h-auto w-full drop-shadow-[0_14px_22px_rgba(18,63,61,.10)]"
            />
          </div>

          {/* Desktop organic promise badge. */}
          <div className="pointer-events-none absolute bottom-[4.5%] right-[1.2%] z-20 hidden w-[205px] rotate-[-4deg] lg:block xl:bottom-[3.5%] xl:right-[1.5%] xl:w-[230px] 2xl:w-[248px]">
            <ViewportImage
              media="(min-width: 1024px)"
              src="/images/hospice/hero-v2/more-gentle-days.webp"
              alt="More Gentle Days Together"
              width={1448}
              height={1086}
              loading="eager"
              sizes="248px"
              className="h-auto w-full drop-shadow-[0_14px_26px_rgba(18,63,61,.14)]"
            />
          </div>

          {/* Mobile / tablet photo card. Desktop uses the full-bleed stage above. */}
          <div className="relative z-20 mt-5 overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[0_20px_44px_rgba(18,63,61,.10)] sm:mt-7 sm:rounded-[2.1rem] lg:hidden">
            <div className="relative aspect-[1.28/1] w-full sm:aspect-[1.55/1]">
              <ViewportImage
                media="(max-width: 1023px)"
                src="/images/hospice/hero-v2/senior-dog-home.webp"
                alt="Senior golden retriever resting comfortably at home while being gently petted"
                fill
                priority
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), calc(100vw - 64px)"
                className="object-cover object-[58%_50%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-vet-deepTeal/18 via-transparent to-white/6" />
              <div className="absolute left-2 top-2 w-[42%] max-w-[210px] rotate-[-3deg] sm:left-4 sm:top-3 sm:w-[37%] sm:max-w-[235px]">
                <ViewportImage
                  media="(max-width: 1023px)"
                  src="/images/hospice/hero-v2/still-cherished.webp"
                  alt=""
                  width={1448}
                  height={1086}
                  sizes="(max-width: 639px) 42vw, 235px"
                  aria-hidden="true"
                  className="h-auto w-full"
                />
              </div>
              <div className="absolute bottom-[-1%] right-[-2%] w-[34%] max-w-[180px] rotate-[-5deg] sm:bottom-[-3%] sm:right-0 sm:w-[30%] sm:max-w-[200px]">
                <ViewportImage
                  media="(max-width: 1023px)"
                  src="/images/hospice/hero-v2/more-gentle-days.webp"
                  alt=""
                  width={1448}
                  height={1086}
                  sizes="(max-width: 639px) 34vw, 200px"
                  aria-hidden="true"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom value strip from the supplied reference. */}
      <div className="relative z-40 border-t border-vet-deepTeal/[0.07] bg-white/78 backdrop-blur-[3px] md:backdrop-blur-[8px]">
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-2 gap-2 px-3 py-3 sm:gap-3 sm:px-6 md:px-8 lg:grid-cols-4 lg:gap-0 lg:px-10 lg:py-3.5 xl:px-12 2xl:px-14">
          {trustPoints.map((item, index) => (
            <div
              key={item.title}
              className={`flex min-h-[68px] items-center gap-2 rounded-[1rem] border border-vet-deepTeal/[0.07] bg-white/72 px-2.5 py-2 shadow-[0_7px_18px_rgba(18,63,61,.035)] sm:min-h-[74px] sm:gap-2.5 sm:px-3 lg:min-h-[70px] lg:rounded-none lg:border-y-0 lg:border-l-0 lg:bg-transparent lg:px-5 lg:shadow-none ${
                index < trustPoints.length - 1 ? "lg:border-r" : "lg:border-r-0"
              }`}
            >
              <span className="relative h-9 w-9 shrink-0 sm:h-10 sm:w-10 lg:h-[46px] lg:w-[46px]">
                <Image src={item.icon} alt="" fill sizes="46px" className="object-contain" />
              </span>
              <span className="max-w-[11rem] text-[9px] font-bold leading-[1.3] text-vet-deepTeal min-[380px]:text-[9.5px] sm:text-[10.5px] lg:text-[11px] lg:leading-[1.35] xl:text-[11.5px]">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
