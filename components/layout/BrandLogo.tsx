import Image from "next/image";
import { cn } from "@/lib/cn";

export default function BrandLogo({
  inverse = false,
  compact = false,
  className,
}: {
  inverse?: boolean;
  compact?: boolean;
  className?: string;
  bareInverse?: boolean;
}) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5 max-[360px]:gap-1.5 sm:gap-3.5", className)}>
      <span
        className={cn(
          "relative isolate flex shrink-0 items-center justify-center bg-transparent",
          compact ? "h-12 w-[4.2rem] max-[360px]:w-[3.5rem] sm:h-[3.35rem] sm:w-[4.7rem]" : "h-[4.1rem] w-[5.4rem] sm:h-[4.55rem] sm:w-[6rem]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-[8%] -z-10 rounded-full blur-xl",
            inverse ? "bg-vet-aqua/[.18]" : "bg-vet-sky/80",
          )}
        />
        <Image
          src="/logo/vetifaction-final-mark-header-small.webp"
          alt=""
          width={240}
          height={185}
          unoptimized
          className={cn(
            "h-full w-full scale-[1.06] object-contain",
            inverse
              ? "drop-shadow-[0_0_16px_rgba(88,200,196,.3)]"
              : "drop-shadow-[0_9px_20px_rgba(18,63,61,.16)]",
          )}
        />
      </span>

      <span className="min-w-0 leading-none">
        <span
          className={cn(
            "block whitespace-nowrap font-display font-semibold tracking-[-.045em]",
            compact ? "text-[1.78rem] max-[360px]:text-[1.6rem] sm:text-[1.95rem]" : "text-[2.12rem] sm:text-[2.34rem]",
            inverse ? "text-white" : "text-vet-deepTeal",
          )}
        >
          Vetifaction
        </span>
        <span
          className={cn(
            "mt-1.5 block whitespace-nowrap font-subheading text-[8px] uppercase tracking-[.22em] sm:text-[9px]",
            inverse ? "text-vet-gold" : "text-vet-orange",
          )}
        >
          Veterinary Services
        </span>
      </span>
    </span>
  );
}
