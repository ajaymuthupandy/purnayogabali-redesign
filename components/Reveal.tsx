"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof motion.div> & {
  delay?: number;
  /** "rise" fades a tile up; "unveil" wipes a photo tile open from the bottom. */
  variant?: "rise" | "unveil";
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Plays once as its section enters. The final layout is reserved from the start. */
export default function Reveal({ delay = 0, variant = "rise", children, ...rest }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <motion.div {...rest}>{children}</motion.div>;
  // The wipe starts part-open: a fully clipped element never counts as in view, so it would never play.
  const from = variant === "unveil" ? { clipPath: "inset(40% 0% 0% 0% round 24px)" } : { opacity: 0, y: 18 };
  const to = variant === "unveil" ? { clipPath: "inset(0% 0% 0% 0% round 24px)" } : { opacity: 1, y: 0 };
  return (
    <motion.div
      initial={from}
      whileInView={to}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: variant === "unveil" ? 1.05 : 0.6, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
