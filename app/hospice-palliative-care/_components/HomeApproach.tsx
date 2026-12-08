import Image from "next/image";
import { HeartHandshake, Home, PawPrint, Users } from "lucide-react";

const benefits = [
  { icon: Home, title: "Less stress" },
  { icon: HeartHandshake, title: "More comfort" },
  { icon: PawPrint, title: "Personalized care" },
  { icon: Users, title: "Support for the whole family" },
];

export default function HomeApproach() {
  return (
    <section
      id="in-home-hospice-approach"
      aria-labelledby="in-home-hospice-approach-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#DDF2F6_0%,#F7FBF7_58%,#FFF9F0_100%)] py-10 sm:py-12 lg:py-14 xl:py-16"
    >
      <div className="mx-auto grid w-full max-w-[1440px] gap-7 px-4 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-9 lg:px-8 xl:grid-cols-[0.78fr_1fr] xl:gap-12 xl:px-10">
        <div
          data-hospice-animate
          className="relative mx-auto flex min-h-[300px] w-full max-w-[560px] items-end justify-center sm:min-h-[390px] lg:min-h-[470px] lg:max-w-none xl:min-h-[520px]"
        >
          <Image
            src="/images/hospice/in-home/hospice-home-woman-cat.webp"
            alt="Woman gently holding her cat at home during hospice and palliative care"
            width={1254}
            height={1254}
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 560px, 620px"
            data-hospice-parallax="0.1"
            className="h-auto w-[min(100%,430px)] object-contain object-bottom drop-shadow-[0_22px_34px_rgba(24,69,65,0.12)] sm:w-[min(100%,500px)] lg:w-[min(112%,590px)] xl:w-[min(116%,640px)]"
          />
        </div>

        <div data-hospice-animate className="min-w-0 lg:py-2">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-vet-orange sm:text-sm">
            How our in-home approach helps
          </p>
          <h2
            id="in-home-hospice-approach-title"
            className="mt-2.5 max-w-[47rem] font-display text-[clamp(2.45rem,5vw,4.45rem)] font-semibold leading-[.95] tracking-[-.035em] text-vet-deepTeal"
          >
            Thoughtful Care in Familiar Surroundings.
          </h2>
          <p className="mt-4 max-w-[50rem] text-[15.5px] leading-6 text-vet-body sm:text-base sm:leading-7">
            In-home hospice and palliative care lets your pet receive care in the comfort of home. It can reduce stress, allow for more personalized attention, and help us focus on what matters most to your pet and your family.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-4">
            {benefits.map(({ icon: Icon, title }) => (
              <div
                key={title}
                data-hospice-animate
                className="flex min-h-[124px] flex-col items-center justify-center rounded-[1.3rem] border border-vet-deepTeal/[.08] bg-white/80 px-3 py-4 text-center shadow-[0_12px_30px_rgba(18,63,61,.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(18,63,61,.10)] sm:min-h-[132px]"
              >
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-vet-sky text-vet-richTeal">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-2 text-[13px] font-bold leading-4 text-vet-deepTeal sm:text-sm">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
