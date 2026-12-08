"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpenText,
  ChevronDown,
  HeartHandshake,
  CreditCard,
  Home,
  Mail,
  PawPrint,
  Pill,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  aboutNavigation,
  headerNavigation,
  servicesNavigation,
} from "@/data/navigation";
import { cn } from "@/lib/cn";

type MenuKey = "about" | "services" | null;

const dropdownKey = { About: "about", Services: "services" } as const;

const navIconMap = {
  Home,
  About: UserRound,
  Services: PawPrint,
  Concierge: HeartHandshake,
  "Payment Options": CreditCard,
  PHARMACY: Pill,
  Blog: BookOpenText,
  Contact: Mail,
};

const serviceThemeClasses: Record<string, string> = {
  aqua: "bg-vet-aqua/[.22] text-vet-richTeal",
  teal: "bg-vet-richTeal/[.12] text-vet-richTeal",
  orange: "bg-vet-orange/[.14] text-vet-orange",
  sky: "bg-vet-blue/[.14] text-vet-blue",
  sage: "bg-vet-sage/75 text-vet-deepTeal",
  gold: "bg-vet-gold/[.24] text-vet-deepTeal",
  deep: "bg-vet-deepTeal/10 text-vet-deepTeal",
  tangerine: "bg-vet-tangerine/[.18] text-vet-orange",
};

export default function DesktopNavigation() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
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

  return (
    <div
      ref={rootRef}
      className="relative hidden xl:block"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <nav
        aria-label="Primary"
        className="flex items-center gap-0.5 rounded-[1.35rem] border border-vet-deepTeal/[.08] bg-vet-cream/[.7] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,.9)] backdrop-blur-xl"
      >
        {headerNavigation.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : item.label === "Services"
                ? servicesNavigation.some((service) => pathname.startsWith(service.href))
                : pathname.startsWith(item.href);
          const menuKey = dropdownKey[item.label as keyof typeof dropdownKey] as MenuKey | undefined;
          const hasDropdown = Boolean(menuKey);
          const isExternal = item.href.startsWith("http");
          const Icon = navIconMap[item.label as keyof typeof navIconMap];

          if (hasDropdown && menuKey) {
            const expanded = openMenu === menuKey;
            return (
              <button
                key={item.href}
                type="button"
                aria-expanded={expanded}
                aria-haspopup="true"
                onMouseEnter={() => setOpenMenu(menuKey)}
                onFocus={() => setOpenMenu(menuKey)}
                onClick={() => setOpenMenu((current) => (current === menuKey ? null : menuKey))}
                className={cn(
                  "focus-ring group relative inline-flex min-h-11 items-center gap-1.5 rounded-[1.05rem] px-2 text-[12px] font-extrabold tracking-[-.015em] transition-all duration-200 2xl:px-4",
                  active || expanded
                    ? "bg-vet-aqua text-vet-deepTeal shadow-[0_7px_18px_rgba(88,200,196,.18)]"
                    : "text-vet-deepTeal/[.82] hover:bg-white hover:text-vet-richTeal",
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", expanded ? "text-vet-orange" : active ? "text-vet-deepTeal" : "text-vet-richTeal")} />
                {item.label}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform duration-200", expanded && "rotate-180")}
                  aria-hidden="true"
                />
                {(active || expanded) && (
                  <span className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-vet-aqua via-vet-richTeal to-vet-orange" />
                )}
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "focus-ring group relative inline-flex min-h-11 items-center gap-1.5 rounded-[1.05rem] px-2 text-[12px] font-extrabold tracking-[-.015em] transition-all duration-200 2xl:px-4",
                active
                  ? "bg-vet-deepTeal text-white shadow-[0_8px_20px_rgba(18,63,61,.16)]"
                  : "text-vet-deepTeal/[.82] hover:bg-white hover:text-vet-richTeal",
              )}
            >
              <Icon className={cn("h-3.5 w-3.5", active ? "text-vet-gold" : "text-vet-richTeal")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {openMenu ? (
        <div
          className={cn(
            "absolute top-full z-[90] pt-3",
            openMenu === "services" && "right-0 w-[860px]",
            openMenu === "about" && "left-0 w-[570px]",
          )}
          onMouseEnter={() => setOpenMenu(openMenu)}
        >
          <div className="relative overflow-hidden rounded-[1.8rem] border border-vet-deepTeal/[.09] bg-white/[.98] p-3 shadow-[0_34px_88px_rgba(18,63,61,.19)] backdrop-blur-2xl">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-vet-aqua/70 to-transparent" />
            <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-vet-gold/10 blur-xl md:blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />

            {openMenu === "services" ? <ServicesMegaMenu onNavigate={() => setOpenMenu(null)} /> : null}
            {openMenu === "about" ? <AboutMenu onNavigate={() => setOpenMenu(null)} /> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ServicesMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="relative grid grid-cols-[260px_1fr] gap-3">
      <div className="relative overflow-hidden rounded-[1.35rem] border border-vet-deepTeal/[.055] bg-gradient-to-br from-vet-warmCream via-vet-cream to-vet-sky/60 p-5">
        <div className="absolute -right-8 -top-7 h-32 w-32 rounded-full bg-vet-aqua/20 blur-lg md:blur-2xl" />
        <span className="relative inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[.17em] text-vet-orange">
          <Sparkles className="h-3.5 w-3.5" /> Our services
        </span>
        <h3 className="relative mt-3 font-subheading text-[30px] font-semibold leading-[1.03] tracking-[-.035em] text-vet-deepTeal">
          Complete care, delivered at home.
        </h3>
        <p className="relative mt-3 text-[14.5px] leading-5 text-vet-muted">
          Wellness, medical, senior, hospice and compassionate end-of-life support in a familiar environment.
        </p>
        <div className="relative mt-5 flex items-center gap-2 rounded-2xl border border-vet-deepTeal/[.075] bg-white/[.78] p-3.5 shadow-[0_8px_20px_rgba(18,63,61,.045)]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-vet-gold/[.35] text-vet-deepTeal">
            <HeartHandshake className="h-4 w-4" />
          </div>
          <p className="text-[13.5px] font-bold leading-4 text-vet-deepTeal">Care. Comfort. Compassion. Unleashed.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 p-0.5">
        {servicesNavigation.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            onClick={onNavigate}
            className="focus-ring group flex min-h-[86px] items-center gap-3 rounded-[1.15rem] border border-transparent bg-white/[.55] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-vet-deepTeal/[.075] hover:bg-vet-cream hover:shadow-[0_10px_26px_rgba(18,63,61,.055)]"
          >
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-[inset_0_0_0_1px_rgba(255,255,255,.55)]",
                serviceThemeClasses[service.theme] || "bg-vet-sky text-vet-deepTeal",
              )}
            >
              <Image src={service.icon} alt="" width={28} height={28} sizes="24px" className="h-6 w-6 object-contain" />
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-black leading-4 text-vet-deepTeal transition group-hover:text-vet-richTeal">
                {service.label}
              </span>
              <span className="mt-1 line-clamp-2 block text-[10.5px] leading-4 text-vet-muted">
                {service.description}
              </span>
            </span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-vet-orange opacity-0 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>

    </div>
  );
}

function AboutMenu({ onNavigate }: { onNavigate: () => void }) {
  const icons = [UserRound, BookOpenText, Mail];
  return (
    <div className="relative p-1">
      <div className="mb-2.5 rounded-[1.2rem] border border-vet-aqua/[.15] bg-gradient-to-r from-vet-sky/[.72] to-vet-warmCream px-4 py-3.5">
        <span className="text-[10px] font-black uppercase tracking-[.17em] text-vet-orange">About Vetifaction</span>
        <p className="mt-1 text-[13px] font-bold leading-5 text-vet-deepTeal">
          Personalized mobile veterinary care built around pets, comfort and families.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {aboutNavigation.map((item, index) => {
          const Icon = icons[index] || PawPrint;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "focus-ring group rounded-[1.1rem] border border-vet-deepTeal/[.055] bg-white/70 p-3.5 transition hover:-translate-y-0.5 hover:border-vet-deepTeal/[.08] hover:bg-vet-cream hover:shadow-[0_10px_24px_rgba(18,63,61,.05)]",
                index === aboutNavigation.length - 1 && aboutNavigation.length % 2 === 1 && "col-span-2",
              )}
            >
              <span className="flex items-center gap-2 text-[12.5px] font-black text-vet-deepTeal group-hover:text-vet-richTeal">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-vet-aqua/[.18] text-vet-richTeal">
                  <Icon className="h-4 w-4" />
                </span>
                {item.label}
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-vet-orange opacity-0 transition group-hover:opacity-100" />
              </span>
              <span className="mt-2 block text-[10.5px] leading-4 text-vet-muted">{item.description}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
