import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type Mode = "default" | "hover" | "view";

/** Desktop-only custom cursor: dot → expanded ring → "VIEW" disc over projects. */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 700, damping: 45, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      const next = el?.getAttribute("data-cursor");
      setMode(next === "view" ? "view" : next === "hover" ? "hover" : "default");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  const size = mode === "view" ? 92 : mode === "hover" ? 44 : 10;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full border border-foreground/70 bg-foreground/90 backdrop-blur-[1px]"
        animate={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          backgroundColor:
            mode === "default"
              ? "var(--foreground)"
              : mode === "view"
                ? "color-mix(in oklab, var(--primary) 90%, transparent)"
                : "transparent",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      >
        {mode === "view" && (
          <span className="eyebrow text-primary-foreground">View</span>
        )}
      </motion.div>
    </motion.div>
  );
}
