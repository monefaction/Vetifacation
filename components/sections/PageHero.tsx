import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

/**
 * Shared inner-page hero. Vetifaction's project-wide editorial default is centered.
 * Operational pages can compose their own layout when left alignment is required.
 */
export default function PageHero({ eyebrow, title, description, actions, className }: Props) {
  return (
    <section className={cn("relative overflow-hidden bg-vet-cream py-16 md:py-20 lg:py-24", className)}>
      <div className="mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <header className="vet-section-header">
          {eyebrow ? <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">{eyebrow}</p> : null}
          <h1 className="mx-auto mt-4 max-w-5xl font-display text-vet-deepTeal">{title}</h1>
          {description ? <p className="vet-section-copy mt-5 text-base leading-7 text-vet-muted md:text-lg md:leading-8">{description}</p> : null}
          {actions ? <div className="mt-7 flex flex-wrap justify-center gap-3">{actions}</div> : null}
        </header>
      </div>
    </section>
  );
}
