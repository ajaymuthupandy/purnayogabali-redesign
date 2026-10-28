import { founders } from "@/lib/content";
import MorphBlob from "./MorphBlob";
import ScrollIn from "./ScrollIn";
import StorySection from "./StorySection";
import VisionTree from "./VisionTree";

export default function Founders() {
  return (
    <StorySection id="founders" className="section frame">
      <div className="bento grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-[var(--gap)] sm:col-span-2 lg:col-span-4">
          <h2 className="t-h2 max-w-[12ch] pb-[clamp(8px,1.6vh,20px)] text-olive-deep">{founders.title}</h2>
          <ScrollIn reveal="rise" range={[0.1, 0.85]} className="tile pad flex-1 bg-olive text-cream">
            <VisionTree />
          </ScrollIn>
        </div>

        {founders.people.map((p, i) => (
          <ScrollIn
            key={p.name}
            reveal={i === 0 ? "drop" : "rise"}
            range={[0 + i * 0.1, 0.75 + i * 0.1]}
            className="tile group pad flex flex-col gap-5 bg-sand text-olive-deep lg:col-span-4"
          >
            <div className="relative aspect-square w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <MorphBlob src={p.image} alt={`Portrait of ${p.name}`} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" delay={i * 3} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="t-h3">{p.name}</h3>
              <p className="t-small text-olive">{p.from}</p>
              <p className="t-small text-olive-deep/85 lg:min-h-[4lh]">{p.text}</p>
            </div>
          </ScrollIn>
        ))}
      </div>
    </StorySection>
  );
}
