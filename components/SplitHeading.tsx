"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** One word per line, as in the hero. */
  stack?: boolean;
  delay?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** The hero heading: each word rises out of its own line box once, when the page opens. */
export default function SplitHeading({ text, as = "h2", className, stack, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } };
  const word: Variants = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.8, ease } } };

  return (
    <Tag className={className} aria-label={text} variants={container} initial={reduce ? false : "hidden"} animate="show">
      {text.split(" ").map((w, i, all) => (
        <span key={i} aria-hidden>
          <span className={`${stack ? "block" : "inline-block"} overflow-hidden pb-[0.12em] -mb-[0.12em] align-top`}>
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
          {!stack && i < all.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
