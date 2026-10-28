"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** How far the photo drifts inside its frame, in % of the frame. */
  strength?: number;
};

/** The photo drifts a little inside its tile while the page scrolls; the tile clips it. */
export default function ParallaxImage({ src, alt, sizes, className = "object-cover", preload, strength = 7 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-x-0 -inset-y-[9%]" style={reduce ? undefined : { y }}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={className} />
      </motion.div>
    </div>
  );
}
