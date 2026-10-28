"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero } from "@/lib/content";

const HOLD = 6; // seconds per photo

/** Crossfading hero photos with a slow zoom. */
export default function HeroSlides() {
  const slides = hero.slides;
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const zoom = useTransform(scrollY, [0, 760], [1, reduce ? 1 : 1.14], { clamp: true });

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), HOLD * 1000);
    return () => clearTimeout(t);
  }, [active, reduce, slides.length]);

  return (
    <>
      <motion.div className="absolute inset-0" style={{ scale: zoom }}>
      {slides.map((s, i) => (
        <motion.div
          key={s.src}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === active ? 1 : 0 }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
          aria-hidden={i !== active}
        >
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={i === active && !reduce ? { scale: [1.12, 1] } : { scale: 1.12 }}
            transition={i === active ? { duration: HOLD + 1.3, ease: "easeOut" } : { duration: 0, delay: 1.3 }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              preload={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="(min-width: 1024px) 100vw, 110vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      ))}
      </motion.div>
    </>
  );
}
