"use client";

import { useState } from "react";
import Image from "next/image";
import BrandLogo from "@/components/layout/BrandLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpenText,
  ChevronDown,
  Home,
  HeartHandshake,
  CreditCard,
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Menu,
  PawPrint,
  Pill,
  UserRound,
  X,
} from "lucide-react";
import {
  aboutNavigation,
  headerNavigation,
  servicesNavigation,
} from "@/data/navigation";
import { cn } from "@/lib/cn";
import BookingButton from "@/components/buttons/BookingButton";
import { socialLinks } from "@/config/social";

const socialIcons = { Facebook, Instagram, YouTube: Youtube } as const;

type MobileMenuKey = "about" | "services" | null;

const iconMap = {
  Home,
  About: UserRound,
  Services: PawPrint,
  Concierge: HeartHandshake,
  "Payment Options": CreditCard,
  PHARMACY: Pill,
  Blog: BookOpenText,
  Contact: Mail,
};

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<MobileMenuKey>(null);
  const pathname = usePathname();

  const closeAll = () => {
    setOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <div className="shrink-0 md:hidden">
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-primary-menu"
        onClick={() => setOpen((value) => !value)}
        className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-vet-deepTeal/10 bg-white/[.82] text-vet-deepTeal shadow-[0_10px_24px_rgba(18,63,61,.1)] transition hover:-translate-y-0.5 hover:bg-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div id="mobile-primary-menu" className="absolute inset-x-4 top-[calc(100%+0.75rem)] max-h-[calc(100svh-10rem)] overflow-y-auto overscroll-contain rounded-[1.8rem] border border-vet-deepTeal/10 bg-white/[.98] p-3 shadow-[0_30px_75px_rgba(18,63,61,.2)] backdrop-blur-md">
          <div className="relative mb-3 overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-vet-warmCream via-white to-vet-sky/[.55] p-4">
            <div className="pointer-events-none absolute -right-4 -top-6 opacity-[.08]">
              <Image src="/patterns/vetifaction/paw-solid.png" alt="" width={110} height={110} sizes="110px" />
            </div>
            <div className="relative">
              <BrandLogo compact />
              <p className="mt-2 pl-[4.4rem] text-[9px] font-extrabold uppercase tracking-[.14em] text-vet-richTeal">Mobile in-home veterinary care</p>
            </div>
          </div>

          <nav aria-label="Mobile primary" className="grid gap-1.5">
            {headerNavigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.label === "Services"
                    ? servicesNavigation.some((service) => pathname.startsWith(service.href))
                    : pathname.startsWith(item.href);
              const key: MobileMenuKey =
                item.label === "About"
                  ? "about"
                  : item.label === "Services"
                    ? "services"
                    : null;
              const isExternal = item.href.startsWith("http");
              const Icon = iconMap[item.label as keyof typeof iconMap];

              if (key) {
                const expanded = openSubmenu === key;
                return (
                  <div key={item.href} className="rounded-2xl border border-vet-deepTeal/[.08] bg-vet-cream/[.55] p-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenSubmenu((current) => (current === key ? null : key))}
                      className={cn(
                        "focus-ring flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-extrabold transition",
                        active || expanded ? "bg-white text-vet-deepTeal shadow-sm" : "text-vet-deepTeal hover:bg-white/80",
                      )}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-vet-aqua/[.18] text-vet-richTeal">
                        <Icon className="h-4 w-4" />
                      </span>
                      {item.label}
                      <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", expanded && "rotate-180")} />
                    </button>
                    {expanded ? (
                      <MobileSubmenu menu={key} onNavigate={closeAll} overviewHref={item.href} />
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  onClick={closeAll}
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-ring flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm font-extrabold transition",
                    active
                      ? "bg-vet-deepTeal text-white shadow-[0_8px_18px_rgba(18,63,61,.14)]"
                      : "text-vet-deepTeal hover:bg-vet-sky/70 hover:text-vet-richTeal",
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-vet-gold" : "text-vet-richTeal")} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-vet-deepTeal/10 pt-3">
            <BookingButton className="w-full justify-center rounded-2xl bg-vet-orange text-white shadow-[0_10px_24px_rgba(244,122,39,.2)] hover:bg-vet-tangerine" />
          </div>
          <div className="mt-3 border-t border-vet-deepTeal/10 px-1 pt-3" aria-label="Vetifaction social media">
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-vet-muted">Follow Vetifaction</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label];
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Vetifaction on ${label}`}
                    className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-xl border border-vet-deepTeal/10 bg-vet-cream/70 px-3.5 text-xs font-bold text-vet-deepTeal transition hover:bg-vet-sky/70"
                  >
                    <Icon className="h-4 w-4 text-vet-richTeal" aria-hidden="true" />
                    {label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MobileSubmenu({
  menu,
  onNavigate,
  overviewHref,
}: {
  menu: Exclude<MobileMenuKey, null>;
  onNavigate: () => void;
  overviewHref: string;
}) {
  const items = menu === "about" ? aboutNavigation : servicesNavigation;

  return (
    <div className="grid gap-1 px-2 pb-2 pt-1.5">
      {menu === "about" ? (
        <Link
          href={overviewHref}
          onClick={onNavigate}
          className="focus-ring mb-1 flex min-h-10 items-center justify-between rounded-xl bg-vet-deepTeal px-3 text-xs font-extrabold text-white"
        >
          View overview <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      ) : null}
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="focus-ring flex min-h-10 items-center gap-2 rounded-xl px-3 text-xs font-bold text-vet-deepTeal transition hover:bg-white hover:text-vet-richTeal"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-vet-orange" aria-hidden="true" />
          {item.label}
          <ArrowUpRight className="ml-auto h-3 w-3 text-vet-orange" />
        </Link>
      ))}
    </div>
  );
}
