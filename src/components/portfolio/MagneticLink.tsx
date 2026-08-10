import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  href: string;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/** Magnetic CTA that leans toward the pointer. */
export function MagneticLink({
  children,
  href,
  variant = "ghost",
  external,
  className,
  ariaLabel,
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 14);
  };

  const base =
    "group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors";
  const styles =
    variant === "solid"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border text-foreground hover:border-accent/70 hover:text-accent";

  return (
    <motion.a
      ref={ref}
      href={href}
      data-cursor="hover"
      {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`${base} ${styles} ${className ?? ""}`}
    >
      {children}
    </motion.a>
  );
}
