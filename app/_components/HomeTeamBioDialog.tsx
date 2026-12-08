"use client";

import Image from "next/image";
import { Stethoscope, X } from "lucide-react";
import HomeLauraMobileProfile from "./HomeLauraMobileProfile";
import HomeVictoriaMobileProfile from "./HomeVictoriaMobileProfile";
import HomeSamMobileProfile from "./HomeSamMobileProfile";
import HomeJamieMobileProfile from "./HomeJamieMobileProfile";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Highlight, TeamProfile } from "./HomeTeamProfileSlider";

function DialogHighlightCard({ item }: { item: Highlight }) {
  const Icon = item.icon;

  return (
    <div className="w-full rounded-[1.1rem] border border-vet-deepTeal/[.07] bg-white/[.97] px-4 py-3.5 text-left shadow-[0_13px_30px_rgba(18,63,67,.09)]">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[.9rem] bg-vet-richTeal text-white shadow-[0_9px_20px_rgba(17,139,133,.18)]">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className={`font-display font-semibold leading-[1.02] tracking-[-.02em] text-vet-deepTeal ${
              item.value.length <= 4 ? "text-[1.7rem]" : "text-[1.2rem]"
            }`}
          >
            {item.value === "10+" ? (
              <>
                10<span className="text-[#F47A27]">+</span>
              </>
            ) : (
              item.value
            )}
          </p>
          <p className="mt-1 font-subheading text-[9px] font-extrabold uppercase tracking-[.1em] text-vet-deepTeal/60">
            {item.label}
          </p>
          <p className="mt-1.5 text-[13.5px] leading-[1.45] text-vet-deepTeal/52">
            {item.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomeTeamBioDialog({
  open,
  onOpenChange,
  profile,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile: TeamProfile;
}) {
  const isLaura = profile.id === "laura";
  const isVictoria = profile.id === "victoria";
  const isSam = profile.id === "sam";
  const isJamie = profile.id === "jamie";
  const hasCustomMobileProfile = isLaura || isVictoria || isSam || isJamie;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideClose={hasCustomMobileProfile}
        className={hasCustomMobileProfile
          ? "left-0 top-0 h-[100dvh] max-h-[100dvh] w-screen max-w-none -translate-x-0 -translate-y-0 overflow-y-auto rounded-none border-0 p-0 sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-1.5rem)] sm:max-w-[920px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[2rem] sm:border"
          : "max-h-[calc(100dvh-1rem)] max-w-[920px] overflow-y-auto p-0 sm:max-h-[calc(100dvh-2rem)]"}
      >
        <DialogTitle className="sr-only">{profile.bioTitle}</DialogTitle>
        {hasCustomMobileProfile ? (
          <>
            <div className="sm:hidden">
              {isLaura
                ? <HomeLauraMobileProfile profile={profile} onClose={() => onOpenChange(false)} />
                : isVictoria
                  ? <HomeVictoriaMobileProfile profile={profile} onClose={() => onOpenChange(false)} />
                  : isJamie
                    ? <HomeJamieMobileProfile profile={profile} onClose={() => onOpenChange(false)} />
                    : <HomeSamMobileProfile profile={profile} onClose={() => onOpenChange(false)} />}
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={`Close ${profile.name} profile`}
              className="absolute right-5 top-5 z-30 hidden h-10 w-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-white/95 text-vet-deepTeal shadow-sm sm:flex"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </>
        ) : null}
        <div className={hasCustomMobileProfile ? "hidden min-h-0 sm:grid sm:grid-cols-[.82fr_1.18fr]" : "grid min-h-0 sm:grid-cols-[.82fr_1.18fr]"}>
          <div className="relative min-h-[300px] overflow-visible sm:min-h-[570px]">
            <div className="absolute inset-0 overflow-hidden sm:rounded-l-[2rem]">
              <Image
                src={profile.background}
                alt=""
                fill
                quality={88}
                sizes="(max-width: 639px) 100vw, 42vw"
                className="object-cover object-left"
              />
            </div>

            <div className="absolute -bottom-4 left-1/2 z-20 h-[310px] w-[310px] -translate-x-1/2 sm:-bottom-4 sm:-right-[76px] sm:left-auto sm:h-[540px] sm:w-[540px] sm:translate-x-0">
              <Image
                src={profile.image}
                alt={profile.imageAlt}
                fill
                quality={88}
                sizes="(max-width: 639px) 92vw, 54vw"
                className="object-contain object-bottom drop-shadow-[0_20px_22px_rgba(18,63,67,.17)]"
              />
            </div>
          </div>

          <div className="relative z-10 bg-white px-5 pb-7 pt-12 sm:px-9 sm:py-10 sm:pl-20 lg:px-10 lg:pl-24">
            <DialogHeader>
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-vet-richTeal/15 bg-[#FFF9EE] px-3 py-1.5 font-subheading text-[10px] font-extrabold uppercase tracking-[.14em] text-vet-richTeal">
                <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.cardLabel}
              </div>
              <h2 className="pr-8 font-display text-[2.35rem] font-semibold leading-[.98] text-vet-deepTeal sm:text-[2.8rem]">
                {profile.bioTitle}
              </h2>
              <DialogDescription className="mt-2 text-[13px] leading-5 text-vet-deepTeal/58 sm:text-[14px] sm:leading-6">
                {profile.bioDescription}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5 space-y-3.5 text-[13px] leading-6 text-vet-deepTeal/75 sm:text-[14px] sm:leading-7">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-2.5 sm:hidden" aria-label={`${profile.name} profile highlights`}>
              {profile.highlights.map((item) => (
                <DialogHighlightCard key={`dialog-${profile.id}-${item.label}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
