import type { ReactNode } from "react";

export type HomeMotionPreset = "hero" | "rise" | "left" | "right" | "depth" | "soft" | "scale" | "reveal";
type BaseProps = { children: ReactNode; className?: string };
type RevealProps = BaseProps & { preset?: HomeMotionPreset; delay?: number; duration?: number; amount?: number; once?: boolean; onMount?: boolean };

/** Keep homepage content visible in server HTML. Switching motion.div to div
 * after a viewport subscription hydrates remounted the entire subtree on phones.
 * Stable wrappers also avoid delaying LCP behind entrance animations. */
export function HomeScreenReveal({ children, className }: RevealProps) {
  return <div className={`min-w-0 ${className ?? ""}`}>{children}</div>;
}
export function HomeStagger({ children, className }: BaseProps & { delay?: number; amount?: number; stagger?: number }) {
  return <div className={`min-w-0 ${className ?? ""}`}>{children}</div>;
}
export function HomeStaggerItem({ children, className, hover = true }: BaseProps & { direction?: "up" | "left" | "right" | "scale"; hover?: boolean }) {
  return <div className={`min-w-0 ${hover ? "home-card-hover" : ""} ${className ?? ""}`}>{children}</div>;
}
export function HomeHeroSequence({ children, className }: BaseProps) {
  return <div className={`min-w-0 ${className ?? ""}`}>{children}</div>;
}
export function HomeHeroItem({ children, className }: BaseProps & { direction?: "up" | "left" | "right" }) {
  return <div className={`min-w-0 ${className ?? ""}`}>{children}</div>;
}
