"use client";

import type { ComponentProps } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useStory } from "./StorySection";

type Props = ComponentProps<typeof motion.div> & { turn?: number; range?: [number, number] };

/** A small motif (like a pillar icon) that grows and turns into place as its section scrolls in. */
export default function ScrollSpin({ turn = 90, range = [0.2, 0.8], style, children, ...rest }: Props) {
  const story = useStory();
  const reduce = useReducedMotion();
  const still = useMotionValue(1);
  const p = story && !reduce ? story.enter : still;
  const scale = useTransform(p, range, [0.3, 1]);
  const rotate = useTransform(p, range, [turn, 0]);
  return (
    <motion.div style={{ scale, rotate, ...style }} {...rest}>
      {children}
    </motion.div>
  );
}
