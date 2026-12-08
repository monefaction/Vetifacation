import type { Variants } from "motion/react";

export const premiumEase = [0.25, 0.1, 0.25, 1] as const;

export const premiumEyebrowReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: premiumEase },
  },
};

export const premiumHeadingReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: premiumEase },
  },
};

export const premiumCopyReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08, ease: premiumEase },
  },
};

export const premiumImageReveal: Variants = {
  hidden: { opacity: 0, x: -34, y: 14, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.86, ease: premiumEase },
  },
};

export const premiumStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

export const premiumStepReveal: Variants = {
  hidden: { opacity: 0, x: 34, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: premiumEase },
  },
};

export const premiumIconReveal: Variants = {
  hidden: { opacity: 0, y: -14, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
    },
  },
};
