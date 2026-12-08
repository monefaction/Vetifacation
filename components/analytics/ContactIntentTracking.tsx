"use client";

import { useEffect } from "react";
import { classifyContactLink, recordContactIntent } from "@/lib/analytics/google-ads";

export default function ContactIntentTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!event.isTrusted || event.button !== 0 || event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download")) return;
      const intent = classifyContactLink(anchor.getAttribute("href") || "");
      if (intent) recordContactIntent(window as Window & { dataLayer?: unknown[] }, intent);
    }
    // Capture before navigation; no preventDefault or navigation delay.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
