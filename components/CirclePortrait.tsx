"use client";

import Image from "next/image";
import { useId } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useStory } from "./StorySection";

/**
 * "Purna means complete": the photo opens from a small circle into a full one while the logo's
 * dotted ring draws itself closed around it, both driven by the scroll.
 */
export default function CirclePortrait({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const id = useId().replace(/:/g, "");
  const story = useStory();
  const reduce = useReducedMotion();
  const still = useMotionValue(1);
  const p = story && !reduce ? story.enter : still;

  const radius = useTransform(p, [0.05, 0.95], [14, 50]);
  const clipPath = useMotionTemplate`circle(${radius}% at 50% 50%)`;
  const photoScale = useTransform(p, [0, 1], [1.3, 1]);
  const ring = useTransform(p, [0.15, 1], [0, 1]);
  const turn = useTransform(p, [0, 1], [-120, 0]);

  return (
    <div className="relative size-full [container-type:size]">
      <div className="absolute inset-0 m-auto size-[min(100cqw,100cqh)]">
        <motion.div className="absolute inset-[6%] overflow-hidden rounded-full bg-sand" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: photoScale }}>
            <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-[50%_30%]" />
          </motion.div>
        </motion.div>

        {/* The ring is a circle, so clipping its square box hides nothing; it keeps the turning box from spilling. */}
        <div className="absolute inset-0 overflow-hidden">
        <motion.svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-gold" style={{ rotate: turn }} aria-hidden>
          <defs>
            <mask id={`ring-${id}`}>
              <motion.circle cx="50" cy="50" r="48.5" fill="none" stroke="white" strokeWidth="3" style={{ pathLength: ring }} transform="rotate(-90 50 50)" />
            </mask>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="48.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="0.01 2.2"
            strokeLinecap="round"
            mask={`url(#ring-${id})`}
          />
        </motion.svg>
        </div>
      </div>
    </div>
  );
}
