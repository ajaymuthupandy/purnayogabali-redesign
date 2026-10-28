"use client";

import { AnimatePresence, motion } from "motion/react";
import { dates, links, whatsappWith, type Room } from "@/lib/content";
import { Arrow, Check } from "./icons";

const chip: Record<Room["status"], string> = {
  "Sold out": "bg-olive/10 text-olive line-through decoration-olive/40",
  "Last spot": "bg-gold text-ink",
  "Last 2 spots": "bg-gold text-ink",
  "Contact us": "bg-olive text-cream",
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function PriceTabs({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const program = dates.programs[active];

  return (
    <div className="flex h-full min-h-0 flex-col gap-[clamp(14px,2.2vh,26px)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Programs" className="flex rounded-full bg-cream p-1">
          {dates.programs.map((p, i) => (
            <button
              key={p.key}
              role="tab"
              id={`tab-${p.key}`}
              aria-selected={i === active}
              aria-controls={`panel-${p.key}`}
              onClick={() => onChange(i)}
              className={`relative min-h-11 rounded-full px-5 text-[length:var(--fs-small)] transition-colors ${i === active ? "text-cream" : "text-olive-deep hover:text-olive"}`}
            >
              {i === active && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-olive-deep" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />
              )}
              <span className="relative">{p.tab}</span>
            </button>
          ))}
        </div>
        <p className="t-small text-olive">{program.facts.join(", ")}</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={program.key}
          id={`panel-${program.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${program.key}`}
          className="flex min-h-0 flex-1 flex-col gap-[clamp(14px,2.2vh,26px)]"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <ul className="flex flex-col divide-y divide-olive/10 lg:min-h-0 lg:flex-1 lg:justify-between">
            {program.rooms.map((r, i) => (
              <motion.li
                key={r.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.05 * i, ease }}
                className="-mx-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-2xl px-3 py-[clamp(6px,1vh,12px)] transition-colors hover:bg-cream sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_7.5rem]"
              >
                <span className="min-w-0">
                  <span className="block text-[length:var(--fs-h3)] leading-tight text-olive-deep">{r.name}</span>
                  <span className="t-small block text-olive">{r.detail}</span>
                </span>
                <span className="col-start-1 row-start-2 flex items-baseline gap-2 sm:col-start-2 sm:row-start-1">
                  <span className="text-[length:var(--fs-h3)] leading-tight text-olive-deep">{r.idr}</span>
                  <span className="t-small text-olive">{r.usd}</span>
                </span>
                <span className={`t-small row-span-2 justify-self-end whitespace-nowrap rounded-full px-3 py-1 sm:row-span-1 ${chip[r.status]}`}>{r.status}</span>
              </motion.li>
            ))}
          </ul>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2"
          >
            {program.included.map((item) => (
              <li key={item} className="t-small flex items-start gap-2 text-olive-deep">
                <Check className="mt-[3px] size-4 shrink-0 text-olive" />
                {item}
              </li>
            ))}
          </motion.ul>

          <div className="flex flex-col gap-3">
            <p className="t-small text-olive">{program.deposit}</p>
            <div className="flex flex-wrap gap-3">
              <a href={links.calendly} target="_blank" rel="noopener" className="btn btn-olive">
                Book a free call <Arrow />
              </a>
              <a href={whatsappWith(`Hi Purna Yoga, I'd like to book the ${program.tab.toLowerCase()}.`)} target="_blank" rel="noopener" className="btn btn-line text-olive-deep">
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
