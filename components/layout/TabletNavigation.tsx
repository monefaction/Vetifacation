"use client";

import { pharmacyLink } from "@/config/external-links";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpenText,
  ChevronDown,
  Home,
  HeartHandshake,
  CreditCard,
  Mail,
  MoreHorizontal,
  PawPrint,
  Pill,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { servicesNavigation } from "@/data/navigation";
import { bookingConfig } from "@/config/booking";
import { cn } from "@/lib/cn";

type TabletMenuKey = "services" | "more" | null;

export default function TabletNavigation() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<TabletMenuKey>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const servicesActive =
    servicesNavigation.some((service) => pathname.startsWith(service.href));
  const moreActive = ["/concierge", "/payment-options", "/about", "/blog", "/contact"].some((href) => pathname.startsWith(href));
  const bookingHref = bookingConfig.url;

  return (
    <div ref={rootRef} className="relative hidden items-center gap-1 md:flex xl:hidden">
      <nav
        aria-label="Tablet primary"
        className="flex items-center gap-1 rounded-[1.25rem] border border-vet-deepTeal/[.08] bg-vet-cream/[.7] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,.9)]"
      >
        <TabletLink href="/" label="Home" icon={Home} active={pathname === "/"} />
        <TabletMenuButton
          label="Services"
          icon={PawPrint}
          active={servicesActive}
          expanded={openMenu === "services"}
          onClick={() => setOpenMenu((current) => (current === "services" ? null : "services"))}
        />
        <TabletMenuButton
          label="More"
          icon={MoreHorizontal}
          active={moreActive}
          expanded={openMenu === "more"}
          onClick={() => setOpenMenu((current) => (current === "more" ? null : "more"))}
        />
      </nav>

      <Link
        href={bookingHref}
        aria-label="Book an Appointment"
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-vet-orange/25 bg-vet-orange text-white shadow-[0_10px_24px_rgba(244,122,39,.22)] transition hover:-translate-y-0.5 hover:bg-vet-tangerine"
      >
        <CalendarDays className="h-4 w-4" />
      </Link>

      {openMenu ? (
        <div className="absolute right-0 top-[calc(100%+14px)] z-[90] w-[min(680px,calc(100vw-2.5rem))] overflow-hidden rounded-[1.65rem] border border-vet-deepTeal/10 bg-white/[.98] p-3 shadow-[0_30px_70px_rgba(18,63,61,.18)] backdrop-blur-2xl">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-vet-aqua/[.65] to-transparent" />
          {openMenu === "services" ? <TabletServices onNavigate={() => setOpenMenu(null)} /> : null}
          {openMenu === "more" ? <TabletMore onNavigate={() => setOpenMenu(null)} /> : null}
        </div>
      ) : null}
    </div>
  );
}

function TabletLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Home;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "focus-ring inline-flex min-h-10 items-center gap-1.5 rounded-[.95rem] px-2.5 text-[11px] font-extrabold transition lg:px-3",
        active ? "bg-vet-deepTeal text-white shadow-sm" : "text-vet-deepTeal/[.82] hover:bg-white hover:text-vet-richTeal",
      )}
    >
      <Icon className={cn("h-3.5 w-3.5", active ? "text-vet-gold" : "text-vet-richTeal")} />
      <span className="hidden lg:inline">{label}</span>
    </Link>
  );
}

function TabletMenuButton({
  label,
  icon: Icon,
  active,
  expanded,
  onClick,
}: {
  label: string;
  icon: typeof Home;
  active: boolean;
  expanded: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup="true"
      onClick={onClick}
      className={cn(
        "focus-ring inline-flex min-h-10 items-center gap-1.5 rounded-[.95rem] px-2.5 text-[11px] font-extrabold transition lg:px-3",
        active || expanded
          ? "bg-vet-aqua text-vet-deepTeal shadow-sm"
          : "text-vet-deepTeal/[.82] hover:bg-white hover:text-vet-richTeal",
      )}
    >
      <Icon className={cn("h-3.5 w-3.5", expanded ? "text-vet-orange" : active ? "text-vet-deepTeal" : "text-vet-richTeal")} />
      <span className="hidden lg:inline">{label}</span>
      <ChevronDown className={cn("hidden h-3 w-3 transition-transform lg:block", expanded && "rotate-180")} />
    </button>
  );
}

function TabletServices({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 rounded-[1.15rem] bg-gradient-to-r from-vet-warmCream to-vet-sky/60 px-4 py-3">
        <div>
          <span className="text-[9px] font-black uppercase tracking-[.16em] text-vet-orange">Veterinary services</span>
          <p className="mt-1 text-[13px] font-extrabold text-vet-deepTeal">Complete in-home care for every stage of life.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {servicesNavigation.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            onClick={onNavigate}
            className="focus-ring group flex min-h-[66px] items-center gap-2.5 rounded-[1rem] border border-transparent px-3 py-2 transition hover:border-vet-deepTeal/[.08] hover:bg-vet-cream"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-vet-aqua/[.18]">
              <Image src={service.icon} alt="" width={24} height={24} sizes="20px" className="h-5 w-5 object-contain" />
            </span>
            <span className="min-w-0 text-[11px] font-extrabold leading-4 text-vet-deepTeal">{service.label}</span>
            <ArrowUpRight className="ml-auto h-3 w-3 shrink-0 text-vet-orange opacity-0 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function TabletMore({ onNavigate }: { onNavigate: () => void }) {
  const items = [
    { label: "Payment Options", href: "/payment-options", icon: CreditCard, description: "Payment options, insurance documentation and financial planning." },
    { label: "Concierge", href: "/concierge", icon: HeartHandshake, description: "Personalized pet-service access for clients and non-clients." },
    { label: "About", href: "/about", icon: UserRound, description: "Meet Vetifaction and Dr. Obaid Ullah." },
    { label: "PHARMACY", href: pharmacyLink.url, icon: Pill, description: "Shop Vetifaction Pharmacy for medications, nutrition, supplements and more." },
    { label: "Blog", href: "/blog", icon: BookOpenText, description: "Helpful pet-care education and resources." },
    { label: "Contact", href: "/contact", icon: Mail, description: "Questions, availability and general contact." },
  ];
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => {
        const Icon = item.icon;
        const isExternal = item.href.startsWith("http");
        return (
          <Link
            key={item.href}
            href={item.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            onClick={onNavigate}
            className="focus-ring group rounded-[1.1rem] border border-vet-deepTeal/[.07] bg-vet-cream/[.45] p-3 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_24px_rgba(18,63,61,.07)]"
          >
            <span className="flex items-center gap-2 text-xs font-black text-vet-deepTeal">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-vet-aqua/[.18] text-vet-richTeal">
                <Icon className="h-4 w-4" />
              </span>
              {item.label}
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-vet-orange" />
            </span>
            <span className="mt-2 block text-[10px] leading-4 text-vet-muted">{item.description}</span>
          </Link>
        );
      })}
    </div>
  );
}
