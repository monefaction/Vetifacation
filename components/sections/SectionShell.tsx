import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
type Background = "cream"|"ivory"|"white"|"aqua"|"sage"|"sky"|"gold"|"orange"|"teal";
const backgrounds: Record<Background,string> = { cream:"bg-vet-cream", ivory:"bg-vet-ivory", white:"bg-white", aqua:"bg-vet-aqua/20", sage:"bg-vet-sage", sky:"bg-vet-sky", gold:"bg-vet-gold/25", orange:"bg-vet-orange/10", teal:"bg-vet-deepTeal text-white" };
export default function SectionShell({ background="cream", className, children, ...props }: HTMLAttributes<HTMLElement> & { background?: Background; children: ReactNode }) { return <section className={cn("section-space relative overflow-hidden", backgrounds[background], className)} {...props}>{children}</section>; }
