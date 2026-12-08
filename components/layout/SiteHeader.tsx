import Link from "next/link";
import AnnouncementBar from "./AnnouncementBar";
import DesktopNavigation from "./DesktopNavigation";
import TabletNavigation from "./TabletNavigation";
import MobileNavigation from "./MobileNavigation";
import BookingButton from "@/components/buttons/BookingButton";
import BrandLogo from "@/components/layout/BrandLogo";

export default function SiteHeader() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 border-b border-vet-deepTeal/10 bg-vet-warmCream/[.96] text-vet-deepTeal shadow-[0_14px_40px_rgba(18,63,61,.12)] backdrop-blur-md md:backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-r from-vet-warmCream via-white/[.94] to-vet-sky/[.72]" />
          <div className="absolute -left-20 top-0 h-28 w-72 rounded-full bg-vet-aqua/[.10] blur-xl md:blur-3xl" />
          <div className="absolute right-0 top-0 h-24 w-64 rounded-full bg-vet-gold/[.12] blur-xl md:blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-vet-richTeal/[.24] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-content px-4 py-2.5 md:px-5 xl:px-8">
          <div className="flex min-h-[72px] items-center gap-3 rounded-[1.35rem] border border-vet-deepTeal/[.08] bg-white/[.72] px-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_12px_34px_rgba(18,63,61,.08)] backdrop-blur-md md:backdrop-blur-xl md:min-h-[76px] md:px-3 xl:min-h-[80px] xl:px-4">
            <Link
              href="/"
              prefetch={false}
              className="focus-ring group relative mr-auto inline-flex min-w-0 shrink-0 items-center rounded-xl px-1.5 py-1"
              aria-label="Vetifaction home"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -inset-x-2 inset-y-0 -z-10 rounded-[1.2rem] bg-gradient-to-r from-vet-sky/55 via-white/35 to-transparent opacity-90" />
              <BrandLogo compact className="transition duration-300 group-hover:-translate-y-0.5" />
            </Link>

            <DesktopNavigation />
            <TabletNavigation />

            <div className="hidden items-center xl:flex">
              <div className="mx-2 h-9 w-px bg-vet-deepTeal/10" aria-hidden="true" />
              <BookingButton className="min-h-12 min-w-[176px] rounded-full border border-vet-orange/[.18] bg-vet-orange px-5 font-extrabold text-white shadow-[0_12px_28px_rgba(244,122,39,.22)] transition hover:-translate-y-0.5 hover:bg-vet-tangerine" />
            </div>

            <MobileNavigation />
          </div>
        </div>
      </header>
    </>
  );
}
