import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const themes = {
  aqua: "bg-vet-richTeal text-white",
  teal: "bg-[#149F98] text-white",
  orange: "bg-vet-orange text-white",
  gold: "bg-[#D79A25] text-white",
  sage: "bg-[#789B77] text-white",
  sky: "bg-[#559DB9] text-white",
  deep: "bg-[#0E6B69] text-white",
  tangerine: "bg-[#EA621F] text-white",
} as const;

type Theme = keyof typeof themes;

type Props = {
  title: string;
  description?: string;
  href: string;
  theme?: Theme;
  image?: string;
  imageAlt?: string;
  icon?: string;
  compact?: boolean;
};

export default function ServiceCard({
  title,
  description,
  href,
  theme = "aqua",
  image,
  imageAlt,
  icon,
  compact = false,
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring group relative block overflow-hidden rounded-[1.45rem] border border-white/30 shadow-[0_14px_34px_rgba(18,63,67,.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(18,63,67,.16)]",
        themes[theme],
      )}
    >
      {image ? (
        <div className={cn("relative overflow-hidden", compact ? "h-[6.25rem]" : "h-32 md:h-36")}>
          <Image
            src={image}
            alt={imageAlt || ""}
            fill
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(18,63,67,.22)] to-transparent" />
        </div>
      ) : null}
      <div className={cn("relative", compact ? "min-h-[138px] p-4 pb-14" : "min-h-[160px] p-5 pb-16") }>
        {icon ? (
          <span className="absolute -top-7 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white/70 bg-white shadow-md">
            <Image src={icon} alt="" width={27} height={27} sizes="27px" className="h-7 w-7 object-contain" />
          </span>
        ) : null}
        <div className={cn("text-center", icon && "pt-5")}>
          <h3 className={cn("mx-auto font-display font-semibold tracking-[-.015em] text-white", compact ? "text-base" : "text-lg")}>{title}</h3>
          {description ? <p className="mx-auto mt-3 max-w-[17rem] text-[14.5px] leading-5 text-white/[.88]">{description}</p> : null}
        </div>
        <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/75 text-white transition group-hover:translate-x-0.5">
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
