"use client";

import { createContext, useContext, useRef, type ComponentProps } from "react";
import { useScroll, type MotionValue } from "motion/react";

type Story = {
  /** 0 when the section's top enters at the bottom of the screen, 1 when it reaches the top. */
  enter: MotionValue<number>;
  /** 0 when the section starts to enter, 1 when it has fully left past the top. */
  pass: MotionValue<number>;
};

const StoryContext = createContext<Story | null>(null);
export const useStory = () => useContext(StoryContext);

/**
 * A section that tells its chapter while it scrolls in. Everything inside finishes moving by the time
 * the section reaches the top of the screen, so a menu click always lands on the finished layout.
 */
export default function StorySection({ children, ...rest }: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <StoryContext.Provider value={{ enter, pass }}>
      <section ref={ref} {...rest}>
        {children}
      </section>
    </StoryContext.Provider>
  );
}
