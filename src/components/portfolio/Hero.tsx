import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/portfolio";
import { MagneticLink } from "./MagneticLink";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const lx = useSpring(mx, { stiffness: 90, damping: 22 });
  const ly = useSpring(my, { stiffness: 90, damping: 22 });
  const lightX = useTransform(lx, (v) => `${v * 100}%`);
  const lightY = useTransform(ly, (v) => `${v * 100}%`);
  const tiltX = useTransform(lx, [0, 1], [12, -12]);
  const tiltY = useTransform(ly, [0, 1], [8, -8]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce) return;
    mx.set(e.clientX / window.innerWidth);
    my.set(e.clientY / window.innerHeight);
  };

  const line = { hidden: { y: "110%" }, visible: { y: "0%" } };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-14 pt-32 md:px-12"
    >
      {/* mouse-following light */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(38rem 38rem at var(--lx) var(--ly), color-mix(in oklab, var(--ember) 22%, transparent), transparent 70%)`,
          // @ts-expect-error CSS custom properties
          "--lx": lightX,
          "--ly": lightY,
        }}
      />

      <motion.div style={{ y: reduce ? 0 : yTitle, opacity }} className="relative z-10">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="eyebrow mb-8"
        >
          Portfolio — 2026
        </motion.p>

        <motion.h1
          className="display-xl text-ember-gradient"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}
          style={reduce ? {} : { rotateX: tiltY, rotateY: tiltX, transformPerspective: 1200 }}
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              variants={line}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {profile.name}
            </motion.span>
          </span>
        </motion.h1>

        <div className="mt-8 grid gap-10 border-t border-border pt-8 md:grid-cols-12">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.9 }}
            className="font-display text-sm tracking-[0.22em] text-accent md:col-span-5 md:text-base"
          >
            {profile.disciplines}
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="max-w-xl text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8"
          >
            {profile.intro}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <MagneticLink href="#work" variant="solid">
            View Projects <ArrowDownRight className="h-4 w-4" aria-hidden />
          </MagneticLink>
          <MagneticLink href="#contact">
            Let&apos;s Connect <ArrowUpRight className="h-4 w-4" aria-hidden />
          </MagneticLink>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        style={{ opacity }}
        className="relative z-10 mt-16 flex items-center gap-4 text-muted-foreground"
      >
        <span className="eyebrow">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-border">
          <motion.span
            className="absolute inset-x-0 top-0 h-6 bg-primary"
            animate={reduce ? {} : { y: ["-100%", "240%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
