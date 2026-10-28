"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { gallery, links } from "@/lib/content";
import { lockScroll } from "@/lib/scroll";
import { Chevron, Close, Expand, Instagram } from "./icons";
import StorySection, { useStory } from "./StorySection";

const spring = { type: "spring", stiffness: 140, damping: 26 } as const;

/** The photo strip travels sideways while the page scrolls past, as if walking along it; it can still be dragged. */
function Drift({ children }: { children: React.ReactNode }) {
  const story = useStory();
  const reduce = useReducedMotion();
  const still = useMotionValue(0.5);
  const x = useTransform(story && !reduce ? story.pass : still, [0, 0.5, 1], ["18%", "0%", "-24%"]);
  return (
    <motion.div className="h-full" style={{ x }}>
      {children}
    </motion.div>
  );
}

export default function Gallery() {
  const photos = gallery.photos;
  const [open, setOpen] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const x = useMotionValue(0);

  const bounds = () => {
    const f = frame.current;
    const s = strip.current;
    return f && s ? Math.min(0, f.clientWidth - s.scrollWidth) : 0;
  };

  const slide = (dir: number) => {
    const f = frame.current;
    if (!f) return;
    const target = Math.max(bounds(), Math.min(0, x.get() - dir * f.clientWidth * 0.6));
    animate(x, target, spring);
  };

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <StorySection id="gallery" className="section frame">
      <h2 className="sr-only">Gallery</h2>
      <div className="bento flex flex-col gap-[clamp(18px,3vh,34px)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:flex-1">
            <blockquote className="max-w-[28ch] text-[length:clamp(24px,min(2.5vw,4.4vh),44px)] leading-[1.2] tracking-[-0.012em] text-olive-deep">
              &ldquo;{gallery.proverb}&rdquo;
            </blockquote>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => slide(-1)} className="grid size-12 place-items-center rounded-full border border-olive/30 transition-colors hover:bg-olive-deep hover:text-cream" aria-label="Scroll photos back">
              <Chevron dir="left" />
            </button>
            <button type="button" onClick={() => slide(1)} className="grid size-12 place-items-center rounded-full bg-olive-deep text-cream transition-colors hover:bg-olive" aria-label="Scroll photos forward">
              <Chevron />
            </button>
            <button type="button" onClick={() => setOpen(0)} className="btn btn-gold">
              Open gallery <Expand className="size-4" />
            </button>
            <a href={links.instagram} target="_blank" rel="noopener" className="grid size-12 place-items-center rounded-full border border-olive/30 transition-colors hover:bg-olive-deep hover:text-cream" aria-label="Purna Yoga Bali on Instagram">
              <Instagram />
            </a>
          </div>
        </div>

        <div className="relative h-[clamp(320px,58vh,560px)] lg:h-auto lg:min-h-0 lg:flex-1">
          <div ref={frame} data-scroller className="absolute inset-0 overflow-hidden rounded-[var(--radius-tile)]">
            <Drift>
            <motion.div
              ref={strip}
              className="flex h-full w-max cursor-grab gap-[var(--gap)] active:cursor-grabbing"
              style={{ x }}
              drag="x"
              dragConstraints={frame}
              dragElastic={0.12}
              onDragStart={() => {
                moved.current = true;
                setDragging(true);
              }}
              onDragEnd={() => {
                setDragging(false);
                setTimeout(() => (moved.current = false), 0);
              }}
            >
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => !moved.current && setOpen(i)}
                  className={`tile zoom h-full shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${p.shape === "tall" ? "aspect-[2/3]" : "aspect-[4/3]"} ${dragging ? "scale-[0.97]" : ""}`}
                  aria-label={`Open photo: ${p.alt}`}
                >
                  <Image src={p.src} alt={p.alt} fill draggable={false} sizes="(min-width: 1024px) 60vw, 170vw" className="pointer-events-none object-cover" />
                </button>
              ))}
            </motion.div>
            </Drift>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery"
            data-lenis-prevent
            className="fixed inset-0 z-50 flex flex-col bg-ink/95 p-[var(--gutter)] text-cream"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
          >
            <div className="flex justify-end">
              <button type="button" onClick={() => setOpen(null)} className="grid size-12 place-items-center rounded-full bg-cream/10 hover:bg-cream/20" aria-label="Close gallery">
                <Close />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} className="z-10 grid size-12 shrink-0 place-items-center rounded-full bg-cream/10 hover:bg-cream/20" aria-label="Previous photo">
                <Chevron dir="left" />
              </button>
              <div className="relative h-full flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={open} className="absolute inset-0" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                    <Image src={photos[open].src} alt={photos[open].alt} fill sizes="90vw" className="object-contain" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <button type="button" onClick={() => step(1)} className="z-10 grid size-12 shrink-0 place-items-center rounded-full bg-cream/10 hover:bg-cream/20" aria-label="Next photo">
                <Chevron />
              </button>
            </div>
            <p className="t-small pt-3 text-center text-cream/70">{photos[open].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </StorySection>
  );
}
