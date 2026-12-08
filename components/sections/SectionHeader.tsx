import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Center is the Vetifaction global default. Use left only for operational/split layouts. */
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  const centered = align === "center";

  return (
    <header
      className={cn(
        "max-w-4xl",
        centered ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow font-subheading", centered && "mx-auto")}>{eyebrow}</span>
      ) : null}
      <h2 className={cn("mt-4 text-vet-deepTeal", centered && "mx-auto")}>{title}</h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-7 text-vet-muted md:text-lg md:leading-8",
            centered && "mx-auto max-w-3xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
