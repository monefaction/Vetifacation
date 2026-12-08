import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const themes = {
  aqua: {
    surface: "bg-[#0F817E]",
    badge: "bg-[#E4F7F4]",
    border: "border-[#61C8BF]/45",
    media: "from-[#E6F8F5] via-[#F9FEFD] to-[#CFEFEB]",
    glow: "bg-[#58C8C4]/25",
  },
  teal: {
    surface: "bg-[#169F98]",
    badge: "bg-[#E4F7F4]",
    border: "border-[#6DD4CC]/45",
    media: "from-[#E7F8F6] via-white to-[#D5F2EF]",
    glow: "bg-[#087C7A]/20",
  },
  orange: {
    surface: "bg-[#E96922]",
    badge: "bg-[#FFF0E6]",
    border: "border-[#FFB281]/50",
    media: "from-[#FFF1E7] via-[#FFFBF7] to-[#FFE0CC]",
    glow: "bg-[#F47A27]/22",
  },
  gold: {
    surface: "bg-[#D49A28]",
    badge: "bg-[#FFF5D8]",
    border: "border-[#F2CB6F]/55",
    media: "from-[#FFF7DE] via-[#FFFDF6] to-[#F8E7AF]",
    glow: "bg-[#F4C85A]/24",
  },
  sage: {
    surface: "bg-[#789B77]",
    badge: "bg-[#EFF6EA]",
    border: "border-[#BDD5B8]/55",
    media: "from-[#EEF6EB] via-[#FCFEFB] to-[#DCEBD8]",
    glow: "bg-[#A8C89B]/24",
  },
  sky: {
    surface: "bg-[#559DB9]",
    badge: "bg-[#E9F6FA]",
    border: "border-[#9ED4E6]/55",
    media: "from-[#E9F7FA] via-white to-[#DDF2F6]",
    glow: "bg-[#69B9DB]/22",
  },
  deep: {
    surface: "bg-[#0E6B69]",
    badge: "bg-[#E4F7F4]",
    border: "border-[#62BEB8]/45",
    media: "from-[#EEF8F6] via-[#FFFCF6] to-[#E7EFE7]",
    glow: "bg-[#087C7A]/18",
  },
  tangerine: {
    surface: "bg-[#E65E20]",
    badge: "bg-[#FFF0E6]",
    border: "border-[#FFAA73]/50",
    media: "from-[#FFF2E9] via-[#FFFDF9] to-[#FBE4D4]",
    glow: "bg-[#FF9D45]/22",
  },
} as const;

type Theme = keyof typeof themes;

type Props = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: string;
  theme: Theme;
  media?: string;
  loadImage?: boolean;
};

export default function QuickServiceCard({
  title,
  description,
  href,
  image,
  imageAlt,
  icon,
  theme,
  media = "all",
  loadImage = true,
}: Props) {
  const style = themes[theme];
  // The supplied urn-and-lily cutout has a wider silhouette than the pet photos.
  // Give this one homepage card its own pop-out sizing so the lid rises above
  // the inset frame without hiding the flower or overlapping the card text.
  const isCremationUrn = href === "/cremation-aftercare";
  // Display service names only: never prepend a numeric position to a card title.
  const unnumberedTitle = title.replace(/^\s*\d+[.)-]\s*/, "");

  return (
    <Link
      href={href}
      className="group block h-full pt-9 sm:pt-10 xl:pt-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-orange focus-visible:ring-offset-4"
    >
      <div
        className={cn(
          "relative flex h-full min-h-[22.5rem] flex-col overflow-visible rounded-[1.75rem] border text-white shadow-[0_16px_40px_rgba(18,63,67,.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_64px_rgba(18,63,67,.18)]",
          style.surface,
          style.border,
        )}
      >
        <div className={cn("relative mx-3 mt-3 h-[176px] overflow-visible rounded-[1.45rem] bg-gradient-to-br sm:mx-4 sm:mt-4 sm:h-[190px] xl:h-[198px]", style.media)}>
          <div className={cn("pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-lg md:blur-2xl", style.glow)} />
          <div className="pointer-events-none absolute -left-6 bottom-6 h-24 w-24 rounded-full border border-vet-deepTeal/[.07]" />
          <div className="pointer-events-none absolute bottom-5 left-1/2 h-6 w-[72%] -translate-x-1/2 rounded-full bg-vet-deepTeal/15 blur-xl" />
          <div className="pointer-events-none absolute bottom-3 left-1/2 h-4 w-[56%] -translate-x-1/2 rounded-full bg-white/55 blur-md" />
          <div className="pointer-events-none absolute bottom-4 right-5 h-2 w-2 rounded-full bg-vet-orange/35" />
          <div className="pointer-events-none absolute bottom-8 right-10 h-1.5 w-1.5 rounded-full bg-vet-richTeal/15" />

          <span
            className={cn(
              "absolute left-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/90 shadow-[0_8px_22px_rgba(18,63,67,.13)]",
              style.badge,
            )}
          >
            <ViewportImage media={media} src={icon} alt="" width={26} height={26} sizes="24px" className="h-6 w-6 object-contain" />
          </span>

          {loadImage ? <ViewportImage
            media={media}
            loading="lazy"
            fetchPriority="low"
            src={image}
            alt={isCremationUrn ? "Beige paw-print pet memorial urn with a white lily and green leaves" : imageAlt}
            width={isCremationUrn ? 902 : 1254}
            height={isCremationUrn ? 725 : 1254}
            sizes={isCremationUrn ? "(max-width: 639px) 290px, (max-width: 1279px) 300px, 310px" : "(max-width: 639px) 252px, (max-width: 1279px) 272px, 298px"}
            className={cn(
              "pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 object-contain drop-shadow-[0_22px_34px_rgba(18,63,67,.28)] transition duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.05]",
              isCremationUrn
                ? "top-[-53px] h-auto w-[108%] max-w-[310px] sm:top-[-58px] xl:top-[-55px]"
                : "top-[-66px] h-[252px] w-auto max-w-[112%] sm:top-[-72px] sm:h-[272px] sm:max-w-[118%] xl:top-[-82px] xl:h-[298px] xl:max-w-[124%]",
            )}
          /> : null}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-4 text-center sm:pt-5">
          <h3 className="font-display text-[1.45rem] font-semibold leading-[1.02] tracking-[-.02em] text-white">
            {unnumberedTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-[18rem] text-[15px] leading-[1.45] text-white/[.88]">
            {description}
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/20 pt-3 text-[12px] font-bold uppercase tracking-[.1em] text-white/95">
            <span>View service</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/55 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-vet-deepTeal">
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
