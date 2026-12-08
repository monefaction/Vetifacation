"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
export default function SectionReveal({ children, className }: { children: ReactNode; className?: string }) { const reduce=useReducedMotion(); return <motion.div className={className} initial={reduce?false:{opacity:0,y:18}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,ease:[.2,.8,.2,1]}}>{children}</motion.div>; }
