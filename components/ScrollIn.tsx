"use client";

import type { ComponentProps } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useStory } from "./StorySection";

// inset() sides (top right bottom left, in %) each reveal starts from.
const starts = {
  rise: [100, 0, 0, 0],
  drop: [0, 0, 100, 0],
  left: [0, 100, 0, 0],
  right: [0, 0, 0, 100],
  center: [50, 50, 50, 50],
} as const;

type Props = ComponentProps<typeof motion.div> & {
  /** Which way the tile opens as its section scrolls in. */
  reveal?: keyof typeof starts;
  /** Part of the section's entry (0–1) over which it opens. */
  range?: [number, number];
  radius?: number;
};

/**
 * Opens a tile like a curtain, driven by the scroll, as one step of its section's story.
 * Only clip-path changes: the tile keeps its place, so nothing shifts or overlaps.
 */
export default function ScrollIn({ reveal = "rise", range = [0, 0.85], radius = 24, style, children, ...rest }: Props) {
  const story = useStory();
  const reduce = useReducedMotion();
  const still = useMotionValue(1);
  const p = story && !reduce ? story.enter : still;
  const [t, r, b, l] = starts[reveal];
  const closed = useTransform(p, range, [1, 0]);
  const clipPath = useTransform(closed, (v) => `inset(${t * v}% ${r * v}% ${b * v}% ${l * v}% round ${radius}px)`);
  return (
    <motion.div style={{ clipPath, ...style }} {...rest}>
      {children}
    </motion.div>
  );
}
