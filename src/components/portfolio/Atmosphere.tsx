import { motion, useReducedMotion } from "framer-motion";

/** Fixed atmospheric backdrop: grain, faint grid, drifting crimson/ember light. */
export function Atmosphere() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60" />
      <motion.div
        className="glow-orb absolute -left-40 top-[-10%] h-[46rem] w-[46rem] opacity-30"
        style={{ background: "var(--gradient-crimson)" }}
        animate={reduce ? {} : { x: [0, 120, -40, 0], y: [0, 80, 160, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="glow-orb absolute right-[-15%] top-[35%] h-[38rem] w-[38rem] opacity-20"
        style={{ background: "var(--gradient-ember)" }}
        animate={reduce ? {} : { x: [0, -140, 40, 0], y: [0, -110, 60, 0] }}
        transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="glow-orb absolute bottom-[-20%] left-[30%] h-[40rem] w-[40rem] opacity-20"
        style={{ background: "var(--gradient-crimson)" }}
        animate={reduce ? {} : { x: [0, 90, -90, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 50, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-background/40" />
      <div className="grain-layer absolute inset-0" />
    </div>
  );
}
