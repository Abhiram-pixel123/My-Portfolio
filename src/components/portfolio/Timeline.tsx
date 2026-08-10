import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { timeline } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function Timeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" className="relative scroll-mt-24 px-6 py-28 md:px-12 md:py-40">
      <Reveal>
        <p className="eyebrow mb-10">Journey</p>
      </Reveal>
      <h2 className="display-lg mb-20 max-w-3xl">
        <SplitText text="WHERE I'VE BEEN" />
      </h2>

      <div ref={ref} className="relative pl-8 md:pl-0">
        <div className="absolute left-0 top-0 h-full w-px bg-border md:left-[18%]" aria-hidden>
          <motion.div
            className="h-full w-px origin-top bg-primary"
            style={{ scaleY: reduce ? 1 : scaleY }}
          />
        </div>

        <ol className="space-y-20 md:space-y-28">
          {timeline.map((item) => (
            <li key={item.year} className="relative md:grid md:grid-cols-12 md:gap-10">
              <Reveal className="md:col-span-2">
                <span className="display-md block text-foreground/85">{item.year}</span>
              </Reveal>
              <span
                aria-hidden
                className="absolute -left-8 top-4 h-2 w-2 rounded-full bg-primary md:left-[calc(18%-3.5px)]"
                style={{ boxShadow: "var(--glow-primary)" }}
              />
              <Reveal delay={0.12} className="mt-4 md:col-span-7 md:col-start-5 md:mt-3">
                <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
                  <span className="mr-3 text-accent">→</span>
                  {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
