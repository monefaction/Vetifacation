import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Home, Phone, Sparkles } from "lucide-react";
import { contactConfig } from "@/config/contact";
import SectionReveal from "@/components/effects/SectionReveal";

export default function HospiceFinalCTA() {
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section
      id="hospice-final-cta"
      aria-labelledby="hospice-final-cta-title"
      className="relative overflow-visible bg-[#F9F4E8] pb-10 pt-16 sm:pb-14 sm:pt-20 lg:pb-16 lg:pt-24"
    >
      <div className="relative mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <SectionReveal className="relative overflow-visible rounded-[2rem] md:rounded-[2.4rem]">
          <div className="relative overflow-visible rounded-[2rem] border border-[#005B63]/10 bg-[#F27927] shadow-[0_28px_70px_rgba(0,75,83,.14)] md:rounded-[2.4rem]">
            {/* Flat decorative line-work only. No gradients. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
            >
              <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border border-[#FFF8EC]/22" />
              <div className="absolute left-[39%] top-[-5.5rem] hidden h-72 w-72 rounded-[45%] border border-[#FFD88A]/28 md:block" />
              <div className="absolute -bottom-20 right-[22%] hidden h-64 w-64 rounded-full border border-[#FFF8EC]/12 lg:block" />
              <Image
                src="/patterns/vetifaction/paw-solid.png"
                alt=""
                width={220}
                height={220} sizes="208px"
                className="absolute -right-10 bottom-3 w-44 opacity-[.045] sm:w-52"
              />
            </div>

            <div className="relative grid min-h-[430px] items-center gap-4 px-5 pb-5 pt-7 sm:px-8 sm:py-10 md:px-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-3 lg:px-12 lg:py-8 xl:px-14">
              {/* Content */}
              <div className="relative z-20 mx-auto w-full max-w-[46rem] text-center lg:mx-0 lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EC]/45 bg-[#FFF8EC]/12 px-4 py-2 font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-[#FFF8EC] sm:text-xs">
                  <Heart className="h-4 w-4 text-[#FFD88A]" aria-hidden="true" />
                  Take the next step
                </div>

                <h2
                  id="hospice-final-cta-title"
                  className="mt-5 max-w-[10ch] font-display text-[clamp(3rem,5.4vw,5.5rem)] font-semibold leading-[.9] tracking-[-.035em] text-[#FFF8EC] lg:max-w-[9.6ch]"
                >
                  We&apos;re Here to Help.
                </h2>

                <p className="mx-auto mt-5 max-w-[41rem] text-[15.5px] font-medium leading-6 text-[#FFF8EC]/92 sm:text-base sm:leading-7 lg:mx-0 lg:text-[1.02rem]">
                  Let&apos;s talk about your pet&apos;s comfort, your questions, and the options available. You do not need to have all the answers yet.
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
                  <Link
                    href="/contact?intent=hospice-comfort-care"
                    className="focus-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#005B63]/10 bg-[#FFF8EC] px-6 py-3 text-sm font-extrabold text-[#005B63] shadow-[0_14px_32px_rgba(0,75,83,.14)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFD88A] sm:min-w-[285px]"
                  >
                    Request a Comfort-Care Consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>

                  <a
                    href={phoneHref}
                    aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                    className="focus-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#FFF8EC]/75 bg-transparent px-5 py-3 text-sm font-extrabold text-[#FFF8EC] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFF8EC] hover:text-[#005B63] sm:min-w-[220px]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {contactConfig.phone}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-2 text-[10px] font-extrabold uppercase tracking-[.11em] text-[#FFF8EC]/88 sm:text-[11px] lg:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EC]/30 bg-[#FFF8EC]/10 px-3 py-2">
                    <Home className="h-3.5 w-3.5 text-[#FFD88A]" aria-hidden="true" />
                    In-home comfort care
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EC]/30 bg-[#FFF8EC]/10 px-3 py-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#FFD88A]" aria-hidden="true" />
                    Compassionate guidance
                  </span>
                </div>
              </div>

              {/* Dog composition mirrors the premium Home CTA cutout treatment. */}
              <div className="relative z-10 mx-auto mt-1 -mb-2 h-[352px] w-full max-w-[18.75rem] overflow-visible sm:mt-0 sm:h-[365px] sm:max-w-[29rem] lg:-mb-8 lg:h-[455px] lg:max-w-none xl:-mb-8 xl:h-[475px]">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-[-4%] h-[74%] w-[96%] rounded-t-[48%] bg-[#FFF2D7]/92 sm:right-[-4%] sm:h-[76%] lg:right-[-6%] lg:h-[78%]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-16%] top-0 z-20 hidden w-[132px] lg:block xl:left-[-14%] xl:w-[150px]"
                >
                  <Image
                    src="/images/hospice/final-cta/same-love-more-good-days.webp"
                    alt=""
                    width={1122}
                    height={1402}
                    sizes="150px"
                    className="h-auto w-full object-contain"
                  />
                </div>

                <Image
                  src="/images/hospice/final-cta/hospice-cta-golden-doodle.webp"
                  alt="Golden doodle representing compassionate in-home hospice and palliative veterinary care"
                  fill
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  data-hospice-parallax="0.12"
                  className="pointer-events-none origin-bottom object-contain object-bottom -translate-y-1 scale-[1.13] drop-shadow-[0_22px_30px_rgba(0,75,83,.18)] sm:translate-y-0 sm:scale-[1.05] lg:translate-x-5 lg:scale-[1.3] xl:translate-x-7 xl:scale-[1.36]"
                />

                <div className="absolute bottom-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#005B63]/10 bg-[#FFF8EC]/95 px-4 py-2 text-center shadow-[0_10px_24px_rgba(0,75,83,.12)] sm:bottom-4 lg:bottom-3 lg:left-[46%]">
                  <p className="font-display text-base font-semibold leading-none text-[#005B63]">Comfort starts at home</p>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#F27927]">Vetifaction</p>
                </div>
              </div>
            </div>

          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
