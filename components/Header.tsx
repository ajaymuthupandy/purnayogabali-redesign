"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { links, nav } from "@/lib/content";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
import { Arrow, Close } from "./icons";
import ToTopLink from "./ToTopLink";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the panel first, then scroll once the page can move again.
  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        scrollToTarget(href);
      }),
    );
  };

  return (
    <header className="relative z-30 h-[var(--header-h)] px-[var(--gutter)]">
      <div className="flex h-full items-center justify-between gap-6">
        <ToTopLink className="flex shrink-0 items-center gap-3" aria-label="Purna Yoga Bali, back to top">
          <Image src="/images/brand/logo.avif" alt="" width={62} height={62} className="size-[56px] lg:size-[62px]" preload />
          <span className="text-[20px] leading-none tracking-[-0.01em] text-olive-deep lg:text-[22px]">Purna Yoga Bali</span>
        </ToTopLink>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(16px,1.9vw,34px)] lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link text-olive-deep">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={links.calendly} target="_blank" rel="noopener" className="btn btn-gold hidden sm:inline-flex lg:hidden xl:inline-flex">
            Book a free call <Arrow />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-12 place-items-center rounded-full bg-sand text-olive-deep lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
              <span className="h-px w-3/4 bg-current" />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-50 flex flex-col bg-olive-deep px-[var(--gutter)] pb-8 text-cream lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-[var(--header-h)] items-center justify-between">
              <span className="text-[20px]">Purna Yoga Bali</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-12 place-items-center rounded-full bg-cream/10"
                aria-label="Close menu"
              >
                <Close />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-6 flex flex-col">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="border-b border-cream/15 py-3 text-[32px] leading-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a href={links.calendly} target="_blank" rel="noopener" className="btn btn-gold mt-auto self-start">
              Book a free call <Arrow />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
