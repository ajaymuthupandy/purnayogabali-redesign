import Image from "next/image";
import { hero, links } from "@/lib/content";
import HeroPhoto from "./HeroPhoto";
import HeroSlides from "./HeroSlides";
import Reveal from "./Reveal";
import SplitHeading from "./SplitHeading";
import { Arrow } from "./icons";

export default function Hero() {
  return (
    <section id="home" className="section frame frame--hero">
      <div className="bento grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:pr-[1vw]">
          <SplitHeading as="h1" text={hero.title} stack delay={0.15} className="t-hero text-olive-deep" />

          <Reveal delay={0.55} className="flex flex-col gap-7">
            <p className="max-w-[30ch] text-[length:var(--fs-h3)] leading-snug text-olive">{hero.line}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#courses" className="btn btn-olive">
                Explore courses <Arrow />
              </a>
              <a href={links.calendly} target="_blank" rel="noopener" className="btn btn-line text-olive-deep">
                Book a free call
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <a
              href="#dates"
              className="group inline-flex items-center gap-4 rounded-full bg-sand py-2 pr-6 pl-2 transition-colors duration-300 hover:bg-gold"
            >
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                <Image src={hero.next.image} alt="" fill sizes="56px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </span>
              <span className="flex flex-col">
                <span className="text-[length:var(--fs-h3)] leading-tight text-olive-deep">{hero.next.date}</span>
                <span className="t-small text-olive group-hover:text-olive-deep">{hero.next.text}</span>
              </span>
              <Arrow className="size-4 text-olive-deep transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <HeroPhoto className="tile aspect-[4/3] sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto">
          <HeroSlides />
        </HeroPhoto>
      </div>
    </section>
  );
}
