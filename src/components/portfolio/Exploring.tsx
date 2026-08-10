import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { exploring } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

function FloatingWord({ word, i }: { word: string; i: number }) {
  const depth = ((i % 4) + 1) * 8;
  return (
    <span
      className="font-display text-3xl font-semibold tracking-tight text-foreground/45 transition-colors duration-500 hover:text-accent md:text-6xl"
      data-depth={depth}
    >
      {word}
    </span>
  );
}

export function Exploring() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const x1 = useTransform(sx, [-1, 1], [-40, 40]);
  const y1 = useTransform(sy, [-1, 1], [-24, 24]);
  const x2 = useTransform(sx, [-1, 1], [26, -26]);
  const y2 = useTransform(sy, [-1, 1], [18, -18]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const half = Math.ceil(exploring.length / 2);

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="relative overflow-hidden px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <p className="eyebrow mb-10">Now</p>
      </Reveal>
      <h2 className="display-md mb-16 max-w-2xl">
        <SplitText text="CURRENTLY EXPLORING" />
      </h2>

      <div className="space-y-10">
        <motion.div
          style={{ x: reduce ? 0 : x1, y: reduce ? 0 : y1 }}
          className="flex flex-wrap items-baseline gap-x-12 gap-y-6"
        >
          {exploring.slice(0, half).map((w, i) => (
            <FloatingWord key={w} word={w} i={i} />
          ))}
        </motion.div>
        <motion.div
          style={{ x: reduce ? 0 : x2, y: reduce ? 0 : y2 }}
          className="flex flex-wrap items-baseline gap-x-12 gap-y-6 md:pl-24"
        >
          {exploring.slice(half).map((w, i) => (
            <FloatingWord key={w} word={w} i={i + half} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
