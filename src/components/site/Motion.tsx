import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionProps } from "framer-motion";

const easeOutExpo = [0.19, 1, 0.22, 1] as const;

/* -------------------------------------------------------------------------- */
/* Reveal — viewport-triggered fade + slide. Drop-in for the old Reveal API.  */
/* -------------------------------------------------------------------------- */

type RevealProps = {
  children: ReactNode;
  delay?: number; // ms
  y?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header" | "footer";
  once?: boolean;
  amount?: number;
};

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: 0.9,
        ease: easeOutExpo,
        delay: delay / 1000,
      }}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* Stagger container + items                                                  */
/* -------------------------------------------------------------------------- */

export function Stagger({
  children,
  className = "",
  delay = 0,
  step = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  step?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 24,
  ...rest
}: { children: ReactNode; className?: string; y?: number } & MotionProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Parallax — translateY tied to element's scroll progress                    */
/* -------------------------------------------------------------------------- */

export function Parallax({
  children,
  speed = 0.3,
  className = "",
}: {
  children: ReactNode;
  speed?: number; // 0 = static, 1 = scroll-locked. negative = inverse.
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [120 * speed, -120 * speed]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollScene — wraps a section, exposes its own scroll progress to children */
/* -------------------------------------------------------------------------- */

export function useSectionScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  return { ref, scrollYProgress };
}

/* -------------------------------------------------------------------------- */
/* ScrollSection — drop-in section wrapper that fades & slides on enter,      */
/* and applies a subtle parallax to its inner content as the user scrolls.    */
/* -------------------------------------------------------------------------- */

export function ScrollSection({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.9,
        ease: easeOutExpo,
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* RevealWipe — a transition where a colored block sweeps across to reveal     */
/* -------------------------------------------------------------------------- */

export function RevealWipe({
  children,
  delay = 0,
  className = "",
  color = "var(--accent)",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  color?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: delay / 1000 + 0.3, duration: 0.15 }}
      >
        {children}
      </motion.div>
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{ background: color }}
        initial={{ x: "-100%" }}
        whileInView={{ x: ["-100%", "0%", "100%"] }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1],
          delay: delay / 1000,
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BouncyButton — button that stretches & compresses on hover and tap        */
/* -------------------------------------------------------------------------- */

export function BouncyButton({
  children,
  className = "",
  onClick,
  ...props
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
} & MotionProps) {
  return (
    <motion.button
      className={className}
      onClick={onClick}
      whileHover={{ scaleX: 0.94, scaleY: 1.06 }}
      whileTap={{ scaleX: 1.06, scaleY: 0.94 }}
      transition={{ type: "spring", stiffness: 450, damping: 14 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* FluidBlur — fades & transitions from blurred state to sharp clarity        */
/* -------------------------------------------------------------------------- */

export function FluidBlur({
  children,
  delay = 0,
  duration = 0.8,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { filter: "blur(12px)", opacity: 0 }}
      whileInView={{ filter: "blur(0px)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        ease: [0.19, 1, 0.22, 1],
        delay: delay / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}
