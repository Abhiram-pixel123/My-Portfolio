import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { philosophy } from "@/content/portfolio";
import { SplitText } from "./Reveal";

export function Philosophy() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-32 md:py-52">
      <motion.h2
        aria-hidden
        style={{ x: reduce ? 0 : x }}
        className="display-xl outline-type whitespace-nowrap opacity-40"
      >
        THE PHILOSOPHY
      </motion.h2>
      <h2 className="sr-only">The Philosophy</h2>

      <div className="mx-auto mt-16 max-w-5xl px-6 md:mt-28 md:px-12">
        {philosophy.map((line, i) => (
          <p key={i} className="display-md mb-6 text-foreground/90">
            <SplitText text={line} delay={i * 0.1} />
          </p>
        ))}
      </div>
    </section>
  );
}
