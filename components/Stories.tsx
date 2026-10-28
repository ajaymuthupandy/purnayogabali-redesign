"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { stories } from "@/lib/content";
import { Chevron } from "./icons";
import ScrollIn from "./ScrollIn";
import StorySection from "./StorySection";

const HOLD = 8; // seconds per story
const ease = [0.22, 1, 0.36, 1] as const;

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

function Face({ name, image, sizes, className = "" }: { name: string; image: string; sizes: string; className?: string }) {
  return image ? (
    <Image src={image} alt="" fill sizes={sizes} className={`scale-[1.06] object-cover ${className}`} />
  ) : (
    <span className="absolute inset-0 grid place-items-center bg-olive text-cream" aria-hidden>
      <span className="text-[length:clamp(16px,30%,72px)]">{initials(name)}</span>
    </span>
  );
}

export default function Stories() {
  const { list, title } = stories;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const current = list[active];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % list.length), HOLD * 1000);
    return () => clearTimeout(t);
  }, [active, paused, reduce, list.length]);

  const step = (d: number) => setActive((a) => (a + d + list.length) % list.length);

  return (
    <StorySection
      id="stories"
      className="section frame"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="bento grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12">
        <ScrollIn reveal="center" range={[0, 0.8]} className="tile grid min-h-[380px] place-items-center bg-gold lg:col-span-5 lg:min-h-0">
          <div className="relative aspect-square w-[min(82%,66vh)]">
            <svg viewBox="0 0 100 100" className="absolute -inset-[7%] size-[114%] text-ink/35 motion-safe:animate-[turn_70s_linear_infinite]" aria-hidden>
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="0.1 3.2" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 overflow-hidden rounded-full bg-sand">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <Face name={current.name} image={current.image} sizes="(min-width: 1024px) 40vw, 80vw" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollIn>

        <ScrollIn reveal="right" range={[0.1, 0.85]} className="tile paper pad flex min-h-[480px] flex-col gap-6 bg-sand text-olive-deep [--paper:url('/images/textures/paper-b.avif')] lg:col-span-7 lg:min-h-0">
          <div className="flex items-start justify-between gap-6">
            <h2 className="t-h2 max-w-[14ch]">{title}</h2>
            <span className="select-none text-[clamp(80px,min(9vw,15vh),160px)] leading-[0.7] text-gold" aria-hidden>
              &ldquo;
            </span>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={active}
                className="cursor-grab touch-pan-y active:cursor-grabbing"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) step(1);
                  else if (info.offset.x > 60) step(-1);
                }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease }}
              >
                <blockquote className="max-w-[30ch] text-[length:clamp(22px,min(2.4vw,4.2vh),44px)] leading-[1.22] tracking-[-0.012em]">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-5 flex flex-col">
                  <span className="text-[length:var(--fs-h3)] leading-tight">{current.name}</span>
                  {current.from && <span className="t-small text-olive">{current.from}</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 sm:gap-0 sm:pl-1">
              {list.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Read ${s.name}'s story`}
                    aria-pressed={on}
                    className={`relative grid size-11 place-items-center rounded-full transition-transform duration-300 hover:z-20 sm:-ml-1.5 sm:first:ml-0 hover:-translate-y-1 ${on ? "z-10 scale-[1.18]" : ""}`}
                  >
                    <span className={`relative size-[38px] overflow-hidden rounded-full border-2 ${on ? "border-olive-deep" : "border-sand"}`}>
                      <Face name={s.name} image={s.image} sizes="48px" className="scale-110!" />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-olive/30 transition-colors hover:bg-olive-deep hover:text-cream" aria-label="Previous story">
                <Chevron dir="left" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-olive-deep text-cream transition-colors hover:bg-olive" aria-label="Next story">
                <Chevron />
              </button>
            </div>
          </div>
        </ScrollIn>
      </div>
    </StorySection>
  );
}
