import { HeartHandshake, ImageIcon, PawPrint } from "lucide-react";
import { cn } from "@/lib/cn";

type HospiceAssetSlotProps = {
  label: string;
  note?: string;
  className?: string;
  variant?: "cream" | "aqua" | "teal" | "orange";
};

const variantClasses = {
  cream: "border-vet-gold/25 bg-[linear-gradient(145deg,rgba(255,249,240,.96),rgba(255,241,220,.9))]",
  aqua: "border-vet-aqua/30 bg-[linear-gradient(145deg,rgba(221,242,246,.98),rgba(88,200,196,.18))]",
  teal: "border-white/15 bg-[linear-gradient(145deg,rgba(8,124,122,.9),rgba(18,63,67,.98))] text-white",
  orange: "border-white/20 bg-[linear-gradient(145deg,rgba(244,122,39,.96),rgba(255,157,69,.92))] text-white",
};

export default function HospiceAssetSlot({
  label,
  note = "Final supplied image will replace this slot",
  className,
  variant = "cream",
}: HospiceAssetSlotProps) {
  const isDark = variant === "teal" || variant === "orange";

  return (
    <div
      data-hospice-asset-slot={label}
      className={cn(
        "group relative isolate overflow-hidden rounded-[2rem] border shadow-[0_28px_70px_rgba(18,63,61,.12)]",
        variantClasses[variant],
        className,
      )}
      aria-label={`${label} placeholder`}
    >
      <div className="pointer-events-none absolute -left-[12%] -top-[10%] h-[52%] w-[52%] rounded-full bg-vet-aqua/25 blur-lg md:blur-2xl" />
      <div className="pointer-events-none absolute -bottom-[18%] -right-[8%] h-[58%] w-[58%] rounded-full bg-vet-orange/18 blur-lg md:blur-2xl" />
      <div className="pointer-events-none absolute left-[10%] top-[16%] h-16 w-16 rounded-full border border-current/10 bg-white/25" />
      <div className="pointer-events-none absolute right-[9%] top-[9%] h-10 w-10 rounded-full border border-current/10 bg-vet-gold/25" />

      <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[340px] lg:min-h-[420px]">
        <div className={cn("relative mb-5 grid h-20 w-20 place-items-center rounded-full border shadow-sm", isDark ? "border-white/20 bg-white/10" : "border-vet-deepTeal/10 bg-white/80")}>
          <ImageIcon className="h-8 w-8" aria-hidden="true" />
          <PawPrint className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-vet-orange p-1.5 text-white shadow-lg" aria-hidden="true" />
        </div>
        <p className="max-w-[18rem] font-display text-2xl font-semibold leading-tight tracking-[-.02em] sm:text-3xl">{label}</p>
        <p className={cn("mt-2 max-w-[19rem] text-xs font-semibold uppercase tracking-[.14em]", isDark ? "text-white/70" : "text-vet-muted")}>{note}</p>
        <HeartHandshake className={cn("mt-5 h-6 w-6", isDark ? "text-vet-gold" : "text-vet-orange")} aria-hidden="true" />
      </div>
    </div>
  );
}
