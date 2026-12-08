"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./cherry-calculator.module.css";

type CherryLoader = ((...args: unknown[]) => void) & { q?: unknown[][] };
declare global {
  interface Window { _hw?: CherryLoader }
}

// Cherry has no public destroy API. Retain its mount across route changes so
// its own state/listeners are created only once per document, not on every visit.
let calculator: HTMLDivElement | null = null;
let initialized = false;

export default function CherryCalculator() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  // Cherry owns the markup. Determine whether it mounted interactive controls;
  // tracking a Cherry analytics event is not required for the UI to be usable.
  const hasControls = useCallback(() =>
    Boolean(calculator?.querySelector('input, select, button, iframe, [role="slider"], [role="button"]')),
  []);
  const checkReady = useCallback(() => {
    if (hasControls()) setStatus("ready");
  }, [hasControls]);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    if (!calculator) {
      calculator = document.createElement("div");
      calculator.id = "calculator";
    }
    container.appendChild(calculator);
    if (!initialized) {
      const loader: CherryLoader = (...args) => { (loader.q ??= []).push(args); };
      window._hw = window._hw || loader;
      window._hw("init", {
        debug: false,
        variables: {
          slug: "vetifaction-pllc", name: "Vetifaction PLLC", images: [36],
          customLogo: "", defaultPurchaseAmount: 750, customImage: "",
          imageCategory: "veterinary", language: "en",
        },
        styles: {
          primaryColor: "#E35E21", secondaryColor: "#E35E2110",
          fontFamily: "Lora", headerFontFamily: "Lora",
        },
      }, ["calculator"]);
      initialized = true;
    }
    // If the script finished while this route was absent, use Cherry's
    // module-render command (implemented by its official widget.js).
    if (window._hw && !window._hw.q && !calculator.firstChild) {
      window._hw("calculator");
    }
    const observer = new MutationObserver(checkReady);
    observer.observe(calculator, { childList: true, subtree: true });
    checkReady();
    setEnabled(true);
    const timeout = window.setTimeout(() => {
      if (!hasControls()) setStatus("error");
    }, 25000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      if (calculator?.parentNode === container) container.removeChild(calculator);
    };
  }, [checkReady, hasControls]);

  return (
    <div className={styles.widget}>
      {status !== "ready" && (
        <p role="status" className={styles.status}>
          {status === "error"
            ? <>Cherry payment estimates are temporarily unavailable. Please reload this page or <a href="tel:+13465580379">contact Vetifaction</a> for assistance.</>
            : "Loading Cherry payment estimates…"}
        </p>
      )}
      <div ref={host} className={`${styles.mount} ${status === "error" ? styles.mountUnavailable : ""}`} />
      <noscript>Please enable JavaScript to use the Cherry calculator.</noscript>
      {enabled && (
        <Script id="_hw" src="https://files.withcherry.com/widgets/widget.js"
          strategy="afterInteractive" onReady={checkReady} onError={() => {
            if (!hasControls()) setStatus("error");
          }} />
      )}
    </div>
  );
}
