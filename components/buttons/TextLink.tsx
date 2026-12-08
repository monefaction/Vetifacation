import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
export default function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={cn("focus-ring group inline-flex items-center gap-2 rounded-md font-semibold text-vet-richTeal hover:text-vet-deepTeal", className)}>{children}<ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>;
}
