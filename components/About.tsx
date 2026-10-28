import type { CSSProperties } from "react";
import { about } from "@/lib/content";
import CirclePortrait from "./CirclePortrait";
import ScrollSpin from "./ScrollSpin";
import StorySection from "./StorySection";

type Pillar = (typeof about.pillars)[number];

function Pillar({ p, side, step }: { p: Pillar; side: "left" | "right"; step: number }) {
  const left = side === "left";
  return (
    <div className={`group flex flex-col gap-3 ${left ? "lg:items-end lg:text-right" : "lg:items-start"}`}>
      <ScrollSpin
        turn={left ? -120 : 120}
        range={[0.25 + step * 0.1, 0.65 + step * 0.08]}
        className="grid size-[clamp(64px,min(6.4vw,11vh),112px)] place-items-center rounded-full bg-sand transition-colors duration-500 group-hover:bg-gold"
      >
        <span
          className="icon-mask size-[62%] text-olive transition-transform duration-500 group-hover:scale-110 group-hover:text-ink"
          style={{ "--icon": `url(${p.icon})` } as CSSProperties}
          aria-hidden
        />
      </ScrollSpin>
      <h3 className="text-[length:var(--fs-h3)] leading-tight">{p.title}</h3>
      <p className="t-small max-w-[26ch] text-olive">{p.text}</p>
    </div>
  );
}

export default function About() {
  const [a, b, c, d] = about.pillars;
  return (
    <StorySection id="about" className="section frame">
      <div className="bento grid grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(20px,3.4vh,40px)] lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1fr)]">
        <h2 className="max-w-[17ch] text-[length:clamp(38px,min(5.6vw,8.4vh),98px)] leading-[1.02] tracking-[-0.022em] text-olive-deep lg:col-span-7">
          {about.title}
        </h2>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:self-end lg:pb-2">
          <p className="max-w-[46ch] text-olive">{about.text}</p>
          <p className="text-[length:var(--fs-h3)] text-olive-deep">{about.signature}</p>
        </div>

        <div className="order-last grid grid-cols-2 gap-6 lg:order-none lg:col-span-3 lg:row-start-2 lg:grid-cols-1 lg:content-around">
          <Pillar p={a} side="left" step={0} />
          <Pillar p={b} side="left" step={2} />
        </div>

        <div className="aspect-square w-full lg:col-span-6 lg:row-start-2 lg:aspect-auto lg:min-h-0">
          <CirclePortrait src={about.image} alt="Rohil and Ewelina standing together in the rice fields" sizes="(min-width: 1024px) 90vw, 150vw" />
        </div>

        <div className="order-last grid grid-cols-2 gap-6 lg:order-none lg:col-span-3 lg:row-start-2 lg:grid-cols-1 lg:content-around">
          <Pillar p={c} side="right" step={1} />
          <Pillar p={d} side="right" step={3} />
        </div>
      </div>
    </StorySection>
  );
}
