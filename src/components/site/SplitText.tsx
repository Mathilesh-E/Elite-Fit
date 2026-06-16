import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const easeOutExpo = [0.19, 1, 0.22, 1] as const;

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  mode?: "char" | "word";
  delay?: number;
  step?: number;
  gradient?: boolean;
  once?: boolean;
};

/**
 * Scroll-triggered character / word reveal with mask + slide.
 * Premium cinematic typography animation.
 */
export function SplitText({
  text,
  className = "",
  as = "h2",
  mode = "word",
  delay = 0,
  step = 0.04,
  gradient = false,
  once = true,
}: Props) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const Comp = motion[as] as typeof motion.h2;
  const tokens = mode === "char" ? Array.from(text) : text.split(" ");

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: delay } },
  };
  const child: Variants = {
    hidden: { y: "110%", opacity: 0 },
    show: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.9, ease: easeOutExpo },
    },
  };

  // Render plain text on SSR + first client paint to avoid hydration mismatch.
  if (!mounted || reduce) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.4 }}
      variants={container}
      aria-label={text}
    >
      {tokens.map((tok, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em" }}
        >
          <motion.span
            variants={child}
            className={`inline-block ${gradient ? "text-gradient-brand" : ""}`}
          >
            {tok === " " ? "\u00A0" : tok}
            {mode === "word" && i < tokens.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

export function MaskReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease: easeOutExpo, delay: delay / 1000 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
