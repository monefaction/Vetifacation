import type { LucideIcon } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="surface-card p-6 text-center">
      {Icon ? (
        <span className="mx-auto mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-vet-aqua/25 text-vet-richTeal">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
      ) : null}
      <h3 className="font-subheading text-vet-deepTeal">{title}</h3>
      <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-6 text-vet-muted">{description}</p>
    </article>
  );
}
