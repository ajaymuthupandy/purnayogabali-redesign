"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { founders } from "@/lib/content";

// Where each part sits on the logo (0–100 box): the spotlight moves to it.
const spots = [
  { cx: 50, cy: 74, rx: 31, ry: 9 }, // roots
  { cx: 50, cy: 55, rx: 9, ry: 14 }, // trunk
  { cx: 50, cy: 34, rx: 39, ry: 24 }, // branches
  { cx: 50, cy: 50, rx: 52, ry: 52 }, // circle
];

const spring = { type: "spring", stiffness: 70, damping: 16 } as const;

/** The Purna Yoga tree: a spotlight walks through roots, trunk, branches and circle until a visitor picks one. */
export default function VisionTree() {
  const { title, parts } = founders.tree;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % parts.length), 4200);
    return () => clearTimeout(t);
  }, [active, auto, reduce, parts.length]);

  const spot = spots[active];

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <h3 className="t-h3">{title}</h3>

      <div className="relative min-h-[170px] flex-1 [container-type:size]">
        <div className="absolute inset-0 m-auto size-[min(100cqw,100cqh)]">
          <Image src="/images/brand/logo.webp" alt="" fill sizes="(min-width: 1024px) 32vw, 80vw" className="object-contain" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
            <defs>
              <mask id={`spot-${id}`}>
                <rect width="100" height="100" fill="white" />
                <motion.ellipse fill="black" initial={false} animate={spot} transition={spring} />
              </mask>
            </defs>
            <rect width="100" height="100" fill="var(--color-olive)" opacity="0.74" mask={`url(#spot-${id})`} />
            <motion.ellipse
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="0.6"
              strokeDasharray="0.01 1.8"
              strokeLinecap="round"
              initial={false}
              animate={{ cx: spot.cx, cy: spot.cy, rx: Math.min(spot.rx + 2, 49), ry: Math.min(spot.ry + 2, 49) }}
              transition={spring}
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div role="tablist" aria-label={title} className="grid grid-cols-4 gap-1 rounded-full bg-cream/10 p-1">
          {parts.map((p, i) => (
            <button
              key={p.key}
              role="tab"
              aria-selected={i === active}
              onClick={() => {
                setAuto(false);
                setActive(i);
              }}
              className={`relative min-h-11 rounded-full px-2 text-[length:var(--fs-small)] transition-colors ${i === active ? "text-ink" : "text-cream/80 hover:text-cream"}`}
            >
              {i === active && (
                <motion.span layoutId="tree-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />
              )}
              <span className="relative">{p.key}</span>
            </button>
          ))}
        </div>
        <div className="relative min-h-[3.2lh]" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active}
              className="text-cream/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {parts[active].text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
