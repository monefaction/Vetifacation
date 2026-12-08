"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import type { HomeFaq } from "@/data/home-faqs";

const HomeFaqAccordion = lazy(() => import("./HomeFaqAccordion"));

/**
 * Defers the interactive FAQ bundle until the section is near the viewport.
 * Server-rendered children remain visible and usable, so there is no blank box
 * or height collapse while the client bundle is still deferred.
 */
export default function DeferredHomeFaqAccordion({
  faqs,
  children,
}: {
  faqs: HomeFaq[];
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "900px 0px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef}>
      {shouldLoad ? (
        <Suspense fallback={children}>
          <HomeFaqAccordion faqs={faqs} />
        </Suspense>
      ) : (
        children
      )}
    </div>
  );
}
