import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

const imageToneClasses = {
  aqua: "from-vet-aqua/20 via-vet-ivory to-vet-sky/22",
  sage: "from-vet-sage/22 via-vet-ivory to-vet-gold/10",
  cream: "from-vet-gold/12 via-vet-ivory to-vet-aqua/14",
} as const;

export default function BlogCard({
  title,
  excerpt,
  image,
  href,
  label,
  imageAlt = "Pet receiving thoughtful care at home",
  imageTone = "aqua",
}: {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  label?: string;
  imageAlt?: string;
  imageTone?: keyof typeof imageToneClasses;
}) {
  return (
    <article className="group h-full overflow-hidden rounded-[1.35rem] border border-[rgba(18,63,61,.12)] bg-[var(--vet-cream)] text-center shadow-[0_12px_30px_rgba(18,63,61,.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(18,63,61,.12)]">
      <div
        className={`relative h-[210px] overflow-hidden bg-gradient-to-br sm:h-[225px] ${imageToneClasses[imageTone]}`}
      >
        <div className="pointer-events-none absolute -left-12 -top-12 h-36 w-36 rounded-full border border-vet-richTeal/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-10 bottom-3 h-28 w-28 rounded-full bg-white/45 blur-lg md:blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-8 w-[54%] -translate-x-1/2 rounded-[50%] bg-vet-deepTeal/10 blur-xl" aria-hidden="true" />

        <Image
          src={image}
          alt={imageAlt}
          fill
          loading="lazy"
          fetchPriority="low"
          sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 34px), (max-width: 1471px) calc(33.333vw - 32px), 450px"
          className="object-contain object-bottom px-4 pt-3 transition duration-500 ease-out group-hover:scale-[1.045] sm:px-5"
        />

        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.13em] text-vet-richTeal shadow-[0_8px_18px_rgba(18,63,61,.08)] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-vet-orange" aria-hidden="true" />
          Pet care guidance
        </div>
      </div>

      <div className="p-5">
        {label ? <p className="font-subheading text-[11px] uppercase tracking-[.15em] text-[var(--vet-orange)]">{label}</p> : null}
        <h3 className="mt-2 font-subheading text-2xl leading-tight text-[var(--vet-deep-teal)]">{title}</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-6 text-[var(--vet-muted)]">{excerpt}</p>
        <Link href={href} className="focus-ring mx-auto mt-4 inline-flex items-center gap-2 rounded-md text-sm font-extrabold text-[var(--vet-rich-teal)]">
          Explore guidance <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
