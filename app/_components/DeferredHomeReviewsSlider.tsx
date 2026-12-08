"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import type { HomeReview } from "@/data/home-reviews";

const HomeReviewsSlider = lazy(() => import("./HomeReviewsSlider"));

export default function DeferredHomeReviewsSlider({
  reviews,
  children,
}: {
  reviews: HomeReview[];
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let observer: IntersectionObserver | null = null;

    const startDeferredLoad = () => {
      if (!desktop.matches || shouldLoad) return;

      const host = hostRef.current;
      if (!host || !("IntersectionObserver" in window)) {
        setShouldLoad(true);
        return;
      }

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          setShouldLoad(true);
          observer?.disconnect();
        },
        { rootMargin: "700px 0px" },
      );
      observer.observe(host);
    };

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) startDeferredLoad();
    };

    startDeferredLoad();
    desktop.addEventListener("change", handleBreakpointChange);

    return () => {
      desktop.removeEventListener("change", handleBreakpointChange);
      observer?.disconnect();
    };
  }, [shouldLoad]);

  return (
    <div ref={hostRef}>
      {shouldLoad ? (
        <Suspense fallback={children}>
          <HomeReviewsSlider reviews={reviews} />
        </Suspense>
      ) : (
        children
      )}
    </div>
  );
}
