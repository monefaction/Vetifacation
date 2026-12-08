"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import useReducedMotion from "@/hooks/useReducedMotion";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const reviews = [
  {
    quote:
      "Vetifaction gave us time, guidance, and so much compassion. We are grateful for the support and the peaceful moments we were able to share at home.",
    name: "Sarah R.",
  },
  {
    quote:
      "They helped us keep our cat comfortable for months. Their care, communication, and kindness meant everything.",
    name: "Michael T.",
  },
  {
    quote:
      "Compassionate, professional, and truly caring. We felt supported every step of the way.",
    name: "Jessica L.",
  },
];

export default function HospiceTestimonials() {
  const reducedMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const scrollFrameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback(
    (index: number) => {
      const scroller = scrollerRef.current;
      const slide = slideRefs.current[index];
      if (!scroller || !slide) return;

      const scrollerRect = scroller.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const left = scroller.scrollLeft + slideRect.left - scrollerRect.left;

      scroller.scrollTo({
        left,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      setActiveIndex(index);
    },
    [reducedMotion],
  );

  const goPrevious = useCallback(() => {
    scrollToIndex((activeIndex - 1 + reviews.length) % reviews.length);
  }, [activeIndex, scrollToIndex]);

  const goNext = useCallback(() => {
    scrollToIndex((activeIndex + 1) % reviews.length);
  }, [activeIndex, scrollToIndex]);

  useEffect(() => {
    if (reducedMotion || reduceMobileMotion || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % reviews.length;
        const scroller = scrollerRef.current;
        const slide = slideRefs.current[next];

        if (scroller && slide) {
          const scrollerRect = scroller.getBoundingClientRect();
          const slideRect = slide.getBoundingClientRect();
          const left = scroller.scrollLeft + slideRect.left - scrollerRect.left;
          scroller.scrollTo({ left, behavior: "smooth" });
        }

        return next;
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, reduceMobileMotion, reducedMotion]);

  const syncActiveSlide = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    if (scrollFrameRef.current !== null) {
      window.cancelAnimationFrame(scrollFrameRef.current);
    }

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      const scrollerRect = scroller.getBoundingClientRect();
      const targetLeft = scrollerRect.left + scrollerRect.width * 0.12;
      let closestIndex = activeIndex;
      let closestDistance = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, index) => {
        if (!slide) return;
        const distance = Math.abs(slide.getBoundingClientRect().left - targetLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
      scrollFrameRef.current = null;
    });
  }, [activeIndex]);

  useEffect(
    () => () => {
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
    },
    [],
  );

  return (
    <section
      id="hospice-family-reviews"
      aria-labelledby="hospice-family-reviews-title"
      className="relative isolate overflow-hidden bg-vet-cream py-9 sm:py-11 lg:py-12 xl:py-14"
    >
      <div className="pointer-events-none absolute -left-24 top-12 h-52 w-52 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-vet-orange/10 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <motion.div
          data-hospice-animate
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-[980px] text-center"
        >
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-vet-orange sm:text-sm">
            What pet families say
          </p>
          <h2
            id="hospice-family-reviews-title"
            className="mt-2 font-display text-[clamp(2.25rem,4.2vw,4rem)] font-semibold leading-[.95] text-vet-deepTeal"
          >
            Kind Words from Families Like Yours.
          </h2>
        </motion.div>

        <div
          className="mt-6 sm:mt-7 lg:mt-8"
          role="region"
          aria-roledescription="carousel"
          aria-label="Pet family testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="mb-4 flex items-center justify-end gap-2 sm:mb-5">
            <button
              type="button"
              onClick={goPrevious}
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-white text-vet-deepTeal shadow-[0_8px_24px_rgba(18,63,61,.08)] transition duration-300 hover:-translate-y-0.5 hover:border-vet-orange/30 hover:bg-vet-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-orange focus-visible:ring-offset-2"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full bg-vet-orange text-white shadow-[0_10px_28px_rgba(242,121,39,.24)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(242,121,39,.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-orange focus-visible:ring-offset-2"
              aria-label="Next testimonial"
            >
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div
            ref={scrollerRef}
            onScroll={syncActiveSlide}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pr-[8%] [scrollbar-width:none] sm:gap-5 sm:pr-[18%] lg:pr-[24%] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review, index) => (
              <motion.article
                key={review.name}
                ref={(node) => {
                  slideRefs.current[index] = node;
                }}
                initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}`}
                className="group relative flex min-h-[245px] w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.8rem] bg-white/95 p-5 shadow-[0_18px_44px_rgba(18,63,61,.09)] ring-1 ring-vet-deepTeal/[.07] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(18,63,61,.13)] sm:w-[72%] sm:p-6 md:w-[48%] lg:w-[42%] xl:w-[36%]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-vet-aqua via-vet-orange to-vet-sage opacity-80" />
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-vet-aqua/10 text-vet-deepTeal transition-transform duration-300 group-hover:scale-105">
                  <Quote className="h-6 w-6" />
                </div>

                <p className="mt-4 text-[16px] leading-7 text-vet-body sm:text-base">
                  “{review.quote}”
                </p>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
                  <span className="font-display text-xl font-semibold text-vet-deepTeal sm:text-2xl">
                    — {review.name}
                  </span>
                  <span className="flex gap-0.5 text-vet-orange" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" />
                    ))}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2" aria-label="Choose testimonial">
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                onClick={() => scrollToIndex(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-orange focus-visible:ring-offset-2 ${
                  activeIndex === index
                    ? "bg-vet-orange sm:w-7"
                    : "bg-vet-deepTeal/20 hover:bg-vet-deepTeal/40"
                }`}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
