"use client";

import type { ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

/** As the visitor scrolls on, the hero window closes into an oval: the first step into the Purna circle. */
export default function HeroPhoto({ className, children }: { className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 760], [0, reduce ? 0 : 1], { clamp: true });
  const insetY = useTransform(y, [0, 1], [0, 7]);
  const insetX = useTransform(y, [0, 1], [0, 13]);
  const round = useTransform(y, [0, 1], [24, 520]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${round}px)`;

  return (
    <motion.div
      className={className}
      style={{ clipPath }}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
