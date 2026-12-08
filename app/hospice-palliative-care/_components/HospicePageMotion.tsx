"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

type MotionStyle = CSSProperties & {
  "--hospice-stagger"?: string;
  "--hospice-parallax-y"?: string;
};

export default function HospicePageMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reduceMobileMotion = window.matchMedia("(max-width: 767px)").matches;
    if (reduceMotion) {
      root.classList.add("hospice-motion-reduced");
      return;
    }

    const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > section"));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          sectionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" },
    );

    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          itemObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );

    root.classList.add("hospice-motion-enabled");

    sections.forEach((section, sectionIndex) => {
      if (sectionIndex === 0) {
        section.classList.add("hospice-motion-hero");
        return;
      }

      section.classList.add("hospice-scroll-section");

      const revealLayer = Array.from(section.children).find((child) => {
        if (!(child instanceof HTMLElement)) return false;
        if (child.getAttribute("aria-hidden") === "true") return false;
        if (child.classList.contains("pointer-events-none")) return false;
        return child.tagName !== "SCRIPT";
      });

      if (revealLayer instanceof HTMLElement) {
        revealLayer.classList.add("hospice-section-reveal-layer");
      }

      const motionItems = Array.from(
        section.querySelectorAll<HTMLElement>("article, details, [data-hospice-animate]"),
      ).slice(0, 36);

      motionItems.forEach((item, itemIndex) => {
        item.classList.add("hospice-motion-item");
        const style = item.style as MotionStyle;
        style["--hospice-stagger"] = `${Math.min(itemIndex, 7) * 55}ms`;
        itemObserver.observe(item);
      });

      sectionObserver.observe(section);
    });

    // Lightweight desktop/tablet parallax. It uses CSS `translate`, so it composes
    // safely with existing Tailwind transform utilities instead of overwriting them.
    const parallaxNodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-hospice-parallax]"),
    );
    let raf = 0;

    const updateParallax = () => {
      raf = 0;
      if (window.innerWidth < 768) {
        parallaxNodes.forEach((node) => {
          const style = node.style as MotionStyle;
          style["--hospice-parallax-y"] = "0px";
        });
        return;
      }

      const viewportCenter = window.innerHeight / 2;
      parallaxNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > window.innerHeight + 160) return;

        const strength = Number(node.dataset.hospiceParallax ?? "0.16");
        const elementCenter = rect.top + rect.height / 2;
        const normalized = (elementCenter - viewportCenter) / Math.max(window.innerHeight, 1);
        const offset = Math.max(-24, Math.min(24, normalized * -52 * strength));
        const style = node.style as MotionStyle;
        style["--hospice-parallax-y"] = `${offset.toFixed(2)}px`;
      });
    };

    const requestParallax = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(updateParallax);
    };

    if (parallaxNodes.length && !reduceMobileMotion) {
      parallaxNodes.forEach((node) => node.classList.add("hospice-parallax-node"));
      updateParallax();
      window.addEventListener("scroll", requestParallax, { passive: true });
      window.addEventListener("resize", requestParallax);
    }

    return () => {
      sectionObserver.disconnect();
      itemObserver.disconnect();
      window.removeEventListener("scroll", requestParallax);
      window.removeEventListener("resize", requestParallax);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="hospice-motion-root">
      {children}
    </div>
  );
}
