"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { courses } from "@/lib/content";
import ScrollIn from "./ScrollIn";
import StorySection from "./StorySection";
import { Arrow, ArrowUpRight } from "./icons";

/** Four photo panels that step up into place; they take turns opening until a visitor picks one. */
export default function Courses() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % courses.list.length), 5000);
    return () => clearTimeout(t);
  }, [active, auto, reduce]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <StorySection id="courses" className="section frame">
      <div className="bento flex flex-col gap-[clamp(18px,3vh,34px)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="t-h2 max-w-[18ch] text-olive-deep">{courses.title}</h2>
          <p className="max-w-[34ch] text-olive lg:text-right">{courses.line}</p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-[var(--gap)] lg:flex-row">
          {courses.list.map((c, i) => {
            const on = i === active;
            const external = c.cta.href.startsWith("http");
            return (
              <ScrollIn
                key={c.title}
                reveal="rise"
                range={[0.05 + i * 0.07, 0.7 + i * 0.07]}
                className="tile group min-h-[440px] lg:min-h-0 lg:[flex:var(--grow)_1_0%] lg:transition-[flex-grow] lg:duration-[800ms] lg:ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ "--grow": on ? 3.3 : 1 } as CSSProperties}
                onMouseEnter={() => pick(i)}
                onFocusCapture={() => pick(i)}
                onClick={() => pick(i)}
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 75vw, 190vw"
                  className={`object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "scale-100" : "lg:scale-110"}`}
                />

                <div
                  className={`absolute inset-x-[clamp(10px,1vw,16px)] bottom-[clamp(10px,1vw,16px)] flex-col gap-3 rounded-[18px] bg-cream p-[clamp(18px,min(1.8vw,3vh),30px)] text-olive-deep ${
                    on ? "flex animate-[card-in_0.7s_0.3s_cubic-bezier(0.22,1,0.36,1)_both]" : "flex lg:hidden"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="t-h3 max-w-[24ch]">{c.title}</h3>
                    <a
                      href={c.cta.href}
                      target={external ? "_blank" : undefined}
                      rel="noopener"
                      aria-label={c.cta.label}
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-300 hover:rotate-45"
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                  <p className="t-small max-w-[52ch] text-olive">{c.text}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {c.facts.map((f) => (
                      <span key={f} className="t-small rounded-full bg-sand px-3 py-1 text-olive-deep">
                        {f}
                      </span>
                    ))}
                    <a href={c.cta.href} target={external ? "_blank" : undefined} rel="noopener" className="u-line t-small ml-auto hidden text-olive-deep sm:inline">
                      {c.cta.label}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  aria-expanded={on}
                  aria-label={`Show ${c.title}`}
                  className={`absolute inset-x-[clamp(10px,1vw,16px)] bottom-[clamp(10px,1vw,16px)] hidden items-center justify-between gap-2 rounded-full bg-cream py-3 pr-3 pl-5 text-left text-olive-deep ${
                    on ? "" : "lg:flex"
                  }`}
                >
                  <span className="t-small leading-tight">{c.label}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand transition-colors group-hover:bg-gold">
                    <Arrow className="size-3.5" />
                  </span>
                </button>
              </ScrollIn>
            );
          })}
        </div>
      </div>
    </StorySection>
  );
}
