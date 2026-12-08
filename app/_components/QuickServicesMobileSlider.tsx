"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import QuickServiceCard from "./QuickServiceCard";
import { homepageServices } from "@/data/services";

export default function QuickServicesMobileSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const nextIndex = Math.max(0, Math.min(index, homepageServices.length - 1));
    const track = trackRef.current;
    const item = itemRefs.current[nextIndex];

    if (!track || !item) return;

    // scrollIntoView also scrolls ancestor containers and can jump the page vertically.
    // Keep this navigation strictly within the carousel's own scroll viewport.
    track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: "smooth" });
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;

    const updateActiveIndex = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const trackLeft = track.getBoundingClientRect().left;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        itemRefs.current.forEach((item, index) => {
          if (!item) return;
          const distance = Math.abs(item.getBoundingClientRect().left - trackLeft);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
      });
    };

    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);
    updateActiveIndex();

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, []);

  return (
    <div className="sm:hidden">
      <div className="mb-4 flex items-center justify-between gap-3 px-0.5">
        <div className="min-w-0 pr-2">
          <p className="text-[10px] font-bold uppercase tracking-[.13em] text-vet-richTeal/75 min-[380px]:text-[11px] min-[380px]:tracking-[.14em]">
            Swipe to explore
          </p>
          <p className="mt-1 text-[13.5px] font-semibold text-vet-muted min-[380px]:text-xs">
            Explore all services
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2" aria-label="Service slider controls">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Show previous service"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-white text-vet-deepTeal shadow-[0_8px_20px_rgba(18,63,67,.08)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 min-[380px]:h-11 min-[380px]:w-11"
          >
            <ChevronLeft className="h-[18px] w-[18px] min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === homepageServices.length - 1}
            aria-label="Show next service"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-vet-deepTeal text-white shadow-[0_10px_24px_rgba(18,63,67,.16)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 min-[380px]:h-11 min-[380px]:w-11"
          >
            <ChevronRight className="h-[18px] w-[18px] min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="w-full min-w-0">
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="In-home veterinary services"
          className="relative flex w-full min-w-0 snap-x snap-mandatory scroll-smooth touch-auto items-stretch gap-3.5 overflow-x-auto overscroll-x-contain pb-6 pt-6 pr-[14%] pl-0.5 [scroll-padding-left:2px] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-[380px]:gap-4 min-[380px]:pt-7 min-[380px]:pr-[13%]"
        >
          {homepageServices.map((service, index) => (
            <div
              key={service.slug}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${homepageServices.length}: ${service.shortTitle}`}
              className="h-auto min-w-[90%] shrink-0 snap-start [scroll-snap-stop:always] min-[380px]:min-w-[88%] min-[480px]:min-w-[86%]"
            >
              <QuickServiceCard
                title={service.shortTitle}
                description={service.description}
                href={service.href}
                theme={service.theme}
                image={service.homeImage}
                imageAlt={service.title}
                icon={service.icon}
                media="(max-width: 639px)"
                loadImage={index <= 1 || Math.abs(index - activeIndex) <= 1}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-center gap-1.5 min-[380px]:gap-2" aria-label="Service slider pagination">
        {homepageServices.map((service, index) => (
          <button
            key={`${service.slug}-dot`}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Show ${service.shortTitle}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`focus-ring h-2.5 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-7 bg-vet-orange min-[380px]:w-8"
                : "w-2.5 bg-vet-deepTeal/20 active:bg-vet-deepTeal/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
