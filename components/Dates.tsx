"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { dates, whatsappWith } from "@/lib/content";
import ParallaxImage from "./ParallaxImage";
import PriceTabs from "./PriceTabs";
import ScrollIn from "./ScrollIn";
import StorySection from "./StorySection";
import { ArrowUpRight } from "./icons";

export default function Dates() {
  const [active, setActive] = useState(0);

  return (
    <StorySection id="dates" className="section frame">
      <div className="bento grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12">
        <div className="flex flex-col gap-[clamp(14px,2.4vh,28px)] lg:col-span-5">
          <h2 className="t-h2 text-olive-deep">{dates.title}</h2>
          <div className="flex flex-col gap-1">
            {dates.list.map((d) => {
              const index = dates.programs.findIndex((p) => p.key === d.program);
              const on = index === active;
              const body = (
                <>
                  {on && <motion.span layoutId="date-pill" className="absolute inset-0 -z-10 rounded-[22px] bg-gold" transition={{ type: "spring", bounce: 0.15, duration: 0.55 }} />}
                  <span className="flex flex-col gap-1">
                    <span className="text-[length:clamp(22px,min(2.1vw,3.6vh),36px)] leading-[1.05] tracking-[-0.012em]">{d.when}</span>
                    <span className="text-olive-deep">{d.what}</span>
                    <span className="t-small text-olive">{d.where}</span>
                  </span>
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      on ? "border-ink/30 text-ink" : "border-olive/25 text-olive group-hover:rotate-45 group-hover:border-olive-deep"
                    }`}
                  >
                    <ArrowUpRight />
                  </span>
                </>
              );
              const cls =
                "group relative isolate flex w-full items-center justify-between gap-4 rounded-[22px] px-[clamp(16px,1.6vw,24px)] py-[clamp(10px,1.5vh,18px)] text-left transition-colors hover:bg-sand";
              return (
                <div key={d.what}>
                  {index >= 0 ? (
                    <button type="button" onClick={() => setActive(index)} aria-pressed={on} className={`${cls} ${on ? "text-ink hover:bg-transparent" : ""}`}>
                      {body}
                    </button>
                  ) : (
                    <a href={whatsappWith("Hi Purna Yoga, when does the next Ayurveda Lifestyle online course start?")} target="_blank" rel="noopener" className={cls}>
                      {body}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <ScrollIn reveal="center" range={[0.15, 0.9]} className="tile aspect-[16/9] lg:aspect-auto lg:min-h-0 lg:flex-1">
            <ParallaxImage src={dates.image} alt="The teacher training villa and pool among the trees, from above" sizes="(min-width: 1024px) 40vw, 100vw" />
          </ScrollIn>
        </div>

        <ScrollIn reveal="right" range={[0, 0.75]} className="tile pad bg-sand lg:col-span-7">
          <h3 className="sr-only">Prices</h3>
          <PriceTabs active={active} onChange={setActive} />
        </ScrollIn>
      </div>
    </StorySection>
  );
}
