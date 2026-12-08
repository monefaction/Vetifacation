"use client";

import { useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 767px)";
let mobileMediaQuery: MediaQueryList | null = null;

function getMobileMediaQuery() {
  if (typeof window === "undefined") return null;
  if (!mobileMediaQuery) mobileMediaQuery = window.matchMedia(MOBILE_QUERY);
  return mobileMediaQuery;
}

function subscribe(callback: () => void) {
  const media = getMobileMediaQuery();
  if (!media) return () => undefined;

  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSnapshot() {
  return getMobileMediaQuery()?.matches ?? false;
}

function getServerSnapshot() {
  return false;
}

/**
 * Returns true on phone-sized viewports where decorative motion should be lighter.
 * It intentionally does not replace prefers-reduced-motion; components still honor
 * the user's OS-level motion preference separately.
 */
export default function useMobileAnimationReduction() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
