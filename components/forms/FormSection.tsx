import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function FormSection({ title, description, children, className }: { title: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-[1.5rem] border border-[rgba(18,63,67,.09)] bg-[rgba(248,244,234,.70)] p-5 md:p-6", className)}>
      <div className="mb-5"><h3 className="font-subheading text-2xl text-[var(--vet-deep-teal)]">{title}</h3>{description ? <p className="mt-1.5 text-[15.5px] leading-6 text-[var(--vet-muted)]">{description}</p> : null}</div>
      {children}
    </section>
  );
}
