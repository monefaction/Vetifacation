import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function AboutShell({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function AboutEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-4 flex items-center justify-center gap-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.28em] text-vet-richTeal sm:text-xs", className)}>
      <span className="h-px w-8 bg-current/45" aria-hidden="true" />
      <span>{children}</span>
      <span className="h-px w-8 bg-current/45" aria-hidden="true" />
    </div>
  );
}

export function NumberPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-vet-aqua/20 px-3 text-sm font-bold text-vet-deepTeal ring-1 ring-vet-richTeal/10", className)}>
      {children}
    </span>
  );
}
