import Link from "next/link";
import { primaryNavigation } from "@/data/navigation";

export default function FooterNavigation() {
  return (
    <nav aria-label="Footer" className="grid gap-2.5">
      {primaryNavigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          prefetch={false}
          className="group inline-flex items-center gap-2 text-sm font-medium text-vet-muted transition hover:text-vet-deepTeal"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-vet-gold transition group-hover:bg-vet-orange" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
