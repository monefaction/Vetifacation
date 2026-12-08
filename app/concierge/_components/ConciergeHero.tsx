import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, PhoneCall } from "lucide-react";
import { contactConfig } from "@/config/contact";

const highlights = [
  { title: "For Vetifaction", detail: "Clients & Non-Clients", icon: "/images/concierge/custom-care-icon.webp" },
  { title: "Access to Specialized", detail: "Services", icon: "/images/concierge/dedicated-team-icon.webp" },
  { title: "Guidance at", detail: "Every Step", icon: "/images/concierge/premium-home-icon.webp" },
] as const;

/** Full-width hero in the user's new Concierge Services design. */
export default function ConciergeHero() {
  return (
    <section aria-labelledby="concierge-title" className="relative isolate overflow-hidden bg-[linear-gradient(110deg,#FFF9F0_0%,#FFFDF8_44%,#E6F5EB_100%)] text-vet-deepTeal">
      <Image src="/images/concierge/hero-botanical-wave.webp" alt="" fill priority sizes="100vw" className="pointer-events-none -z-10 object-cover object-center opacity-75" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,249,240,.9)_0%,rgba(255,249,240,.86)_39%,rgba(255,249,240,.02)_75%)]" />
      <Image src="/images/concierge/botanical-leaves.webp" alt="" width={300} height={300} className="pointer-events-none absolute -bottom-28 -left-28 z-0 w-[215px] -rotate-12 opacity-60 sm:-left-24 sm:w-[270px] xl:-left-32 xl:w-[345px]" />

      <div className="relative mx-auto grid max-w-content items-center gap-0 px-4 pt-7 sm:px-6 sm:pt-8 lg:min-h-[438px] lg:grid-cols-[minmax(0,49%)_minmax(0,51%)] lg:px-8 lg:pt-0 xl:min-h-[480px]">
        <div className="relative z-20 min-w-0 max-w-[640px] pb-4 sm:pb-6 lg:py-8 lg:pr-5">
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[.23em] text-vet-richTeal sm:mb-4">Concierge Services</p>
          <h1 id="concierge-title" className="font-display text-[clamp(2.45rem,4.6vw,5rem)] font-semibold leading-[.96] tracking-[-.025em] text-vet-deepTeal">
            <span className="block">Personalised Care</span>
            <span className="mt-1 block text-[#079b9e]">for Every Need</span>
          </h1>
          <p className="mt-4 max-w-[570px] text-[14px] leading-[1.5] text-vet-body sm:text-[16px] lg:mt-5 lg:leading-[1.5]">
            Vetifaction brings personalized pet care closer to home. For our veterinary clients, our team draws on familiarity with their pet&apos;s medical history and individual needs to help guide healthcare decisions.
          </p>
          <div className="mt-5 flex min-w-0 flex-wrap items-stretch gap-2.5 sm:mt-6 sm:gap-3">
            <a href={contactConfig.phoneHref} className="focus-ring inline-flex min-h-12 min-w-0 w-full items-center justify-center gap-2 rounded-full bg-vet-deepTeal px-4 py-3 text-center text-[13px] font-extrabold text-white shadow-[0_12px_26px_rgba(18,63,61,.18)] transition hover:bg-vet-richTeal sm:w-auto sm:px-5" aria-label={`Call Vetifaction at ${contactConfig.phone}`}>
              <PhoneCall size={19} aria-hidden="true" /> Call Us Now <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link href={bookingConfig.url} className="focus-ring inline-flex min-h-12 min-w-0 w-full items-center justify-center gap-2 rounded-full border-2 border-vet-orange bg-white/90 px-4 py-3 text-center text-[13px] font-extrabold text-vet-orange shadow-sm transition hover:bg-vet-orange hover:text-white sm:w-auto sm:px-5">
              <CalendarDays size={19} aria-hidden="true" /> Request a Concierge Service <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full min-w-0 max-w-[750px] pb-4 sm:h-[355px] sm:pb-0 lg:mx-0 lg:h-full lg:min-h-[430px] xl:min-h-[475px]">
          {/* The image has its own layout box on phones so the benefits card never covers a face or the next section. */}
          <div className="relative h-[245px] sm:absolute sm:inset-0 sm:h-full">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[6%] inset-y-[9%] rounded-[48%] bg-[radial-gradient(ellipse_at_center,rgba(88,200,196,.23),transparent_70%)]" />
            <Image src="/images/concierge/veterinarian-dog-cat-cutout.webp" alt="A veterinarian smiling with a golden retriever and a tabby cat" fill priority quality={90} sizes="(max-width: 1023px) 100vw, 55vw" className="object-contain object-bottom drop-shadow-[0_12px_23px_rgba(18,63,61,.08)]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-1 top-2 z-20 hidden -rotate-6 text-center text-vet-deepTeal xl:block xl:right-2 xl:top-5">
              <span className="block text-3xl leading-none text-vet-richTeal">♡</span>
              <p className="font-[cursive] text-[15px] font-bold italic leading-[1.25] sm:text-[18px] xl:text-[23px]">Personalized.<br />Convenient.<br />Connected.</p>
              <span className="mx-auto mt-2 block h-[3px] w-24 -rotate-6 rounded-full bg-vet-orange" />
            </div>
          </div>

          <div className="relative z-30 mx-auto mt-2 w-full max-w-[330px] rounded-[18px] border border-vet-deepTeal/5 bg-white/95 p-3 shadow-[0_10px_24px_rgba(18,63,61,.12)] backdrop-blur-sm sm:absolute sm:bottom-4 sm:right-1 sm:mt-0 sm:w-[205px] lg:bottom-[7%] xl:w-[225px]">
            <ul className="grid grid-cols-1 gap-2 sm:gap-2.5">
              {highlights.map((item, index) => (
                <li key={item.title} className="flex items-center gap-2.5">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${index === 1 ? "bg-[#DDF3E7]" : "bg-[#E3F6F3]"}`}>
                    <Image src={item.icon} alt="" width={34} height={34} sizes="34px" className="h-[31px] w-[31px] object-contain" />
                  </span>
                  <span className="text-[11px] font-semibold leading-[1.3] text-vet-deepTeal sm:text-[12px]">{item.title}<br />{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
