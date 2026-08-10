import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function Skills() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["6%", "-18%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-10">Capabilities</p>
        </Reveal>
        <h2 className="display-lg max-w-3xl">
          <SplitText text="WHAT I WORK WITH" />
        </h2>
      </div>

      <motion.div
        aria-hidden
        style={{ x: reduce ? 0 : marqueeX }}
        className="mt-16 flex gap-10 whitespace-nowrap font-display text-4xl font-semibold tracking-tight text-foreground/10 md:text-7xl"
      >
        {[...skillGroups, ...skillGroups].map((g, i) => (
          <span key={i}>{g.title} —</span>
        ))}
      </motion.div>

      <div className="mt-16 px-6 md:mt-24 md:px-12">
        {skillGroups.map((group, gi) => (
          <div
            key={group.title}
            className="grid gap-6 border-t border-border py-10 md:grid-cols-12 md:gap-10"
          >
            <Reveal delay={0.05} className="md:col-span-3">
              <h3 className="eyebrow text-accent">{group.title}</h3>
            </Reveal>
            <div className="flex flex-wrap gap-x-8 gap-y-4 md:col-span-9">
              {group.items.map((item, i) => (
                <motion.span
                  key={item}
                  initial={reduce ? false : { opacity: 0, x: -24, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.05 + gi * 0.02,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-2xl font-medium tracking-tight text-foreground/80 transition-colors hover:text-accent md:text-4xl"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
