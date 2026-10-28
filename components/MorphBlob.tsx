"use client";

import Image from "next/image";
import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

// Organic outlines in 0–1 box units, all with the same commands so they can morph into each other.
const shapes = [
  "M0.46,0.02 C0.74,-0.01 0.98,0.18 0.98,0.47 C0.98,0.77 0.8,0.99 0.5,0.98 C0.2,0.97 0.02,0.8 0.02,0.52 C0.02,0.22 0.2,0.05 0.46,0.02 Z",
  "M0.53,0.03 C0.82,0.06 0.99,0.27 0.96,0.55 C0.93,0.84 0.71,0.99 0.45,0.97 C0.17,0.95 0.01,0.74 0.04,0.46 C0.07,0.19 0.26,0.01 0.53,0.03 Z",
  "M0.49,0.01 C0.77,0.03 0.95,0.19 0.98,0.45 C1.0,0.75 0.79,0.97 0.53,0.99 C0.24,1.0 0.02,0.83 0.02,0.54 C0.02,0.25 0.21,0.0 0.49,0.01 Z",
];

export default function MorphBlob({ src, alt, sizes, delay = 0 }: { src: string; alt: string; sizes: string; delay?: number }) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  return (
    <div className="relative h-full w-full">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id={`blob-${id}`} clipPathUnits="objectBoundingBox">
          <motion.path
            d={shapes[0]}
            animate={reduce ? undefined : { d: [shapes[0], shapes[1], shapes[2], shapes[0]] }}
            transition={{ duration: 14, delay, repeat: Infinity, ease: "easeInOut" }}
          />
        </clipPath>
      </svg>
      <div className="absolute inset-0" style={{ clipPath: `url(#blob-${id})` }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
