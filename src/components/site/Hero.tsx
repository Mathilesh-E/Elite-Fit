import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { images } from "@/lib/images";
const heroImg = images.heroGym;
const deadlift = images.workoutDeadlift;
const boxing = images.workoutBoxing;
const hiit = images.workoutHiit;
const ropes = images.workoutRopes;
import { useCountUp } from "@/hooks/use-count-up";
import { AnimatedGrid } from "./AnimatedGrid";

const stats = [
  { value: 8500, suffix: "+", label: "Active Members" },
  { value: 250, suffix: "+", label: "Weekly Classes" },
  { value: 125, suffix: "+", label: "Expert Trainers" },
  { value: 94, suffix: "%", label: "Retention Rate" },
];

const slides = [
  {
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-gym-athlete-doing-push-ups-in-the-dark-40019-large.mp4",
  },
  { type: "image" as const, src: deadlift },
  {
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-man-boxing-in-the-gym-with-heavy-bag-40032-large.mp4",
  },
  { type: "image" as const, src: hiit },
  {
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-man-training-with-battle-ropes-at-the-gym-40018-large.mp4",
  },
];

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="flex flex-col">
      <span ref={ref} className="font-mono text-2xl font-bold text-accent md:text-3xl">
        {v}
        {suffix}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.5, 0]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setIdx((i) => (i + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, []);

  const motionStyleEnabled = mounted && !reduce;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24"
    >
      {/* Cinematic background — crossfade + slow zoom + scroll parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={motionStyleEnabled ? { y: bgY, scale: bgScale } : undefined}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={idx !== i}
            className={`absolute inset-0 h-full w-full transition-all duration-[2500ms] ease-[var(--ease-out-expo)] ${
              idx === i ? "scale-100 opacity-40" : "scale-[1.08] opacity-0 pointer-events-none"
            }`}
          >
            {slide.type === "video" ? (
              <video
                src={slide.src}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={slide.src}
                alt=""
                width={1920}
                height={1088}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <AnimatedGrid className="opacity-70" />
        <div className="absolute -left-32 top-1/3 size-[480px] animate-float rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute -right-32 bottom-1/4 size-[520px] rounded-full bg-accent/15 blur-[160px]" />
        <div className="absolute inset-x-0 top-1/2 h-px overflow-hidden">
          <div className="h-full w-1/3 animate-beam bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        </div>
        {/* scanline */}
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(255,255,255,0.015)_3px,rgba(255,255,255,0.015)_4px)]" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
        style={motionStyleEnabled ? { y: contentY, opacity: contentOpacity } : undefined}
      >
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 backdrop-blur">
          <span className="size-1.5 animate-pulse rounded-full bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            Chennai · 6 branches · Open today
          </span>
        </div>

        <motion.h1
          className="mb-6 max-w-5xl text-balance text-6xl font-extrabold uppercase leading-[0.88] tracking-tighter md:text-8xl lg:text-[9rem]"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        >
          Train like
          <br />
          you <span className="text-gradient-brand italic animate-gradient-text">mean it.</span>
        </motion.h1>

        <p className="mb-10 max-w-xl text-pretty text-lg text-muted-foreground">
          Chennai's premier fitness hub. Real coaches, honest pricing from{" "}
          <span className="font-bold text-accent">₹1,099/month</span>, and a room that actually
          feels good to walk into.
        </p>

        <div className="flex flex-wrap gap-4">
          <motion.div
            whileHover={{ scaleX: 0.94, scaleY: 1.06 }}
            whileTap={{ scaleX: 1.06, scaleY: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 14 }}
          >
            <Link
              to="/consultation"
              className="group relative block overflow-hidden bg-primary px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground shadow-glow-primary"
            >
              <span className="relative z-10">Book Free Consultation</span>
              <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-300 group-hover:translate-y-0" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scaleX: 0.94, scaleY: 1.06 }}
            whileTap={{ scaleX: 1.06, scaleY: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 14 }}
          >
            <Link
              to="/tools/bmi"
              className="block border border-foreground/20 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] transition-colors hover:border-accent hover:text-accent"
            >
              Free BMI Calculator
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scaleX: 0.94, scaleY: 1.06 }}
            whileTap={{ scaleX: 1.06, scaleY: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 14 }}
          >
            <Link
              to="/tools/workout-plan"
              className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Get Workout Plan →
            </Link>
          </motion.div>
        </div>

        {/* slide indicator */}
        <div className="mt-12 flex items-center gap-2">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              whileHover={{ scaleY: 2.5, scaleX: 1.1 }}
              className={`h-1 cursor-pointer transition-all duration-500 rounded-full ${
                idx === i ? "w-12 bg-accent" : "w-6 bg-foreground/30 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Stats strip */}
      <div className="relative z-10 mt-24 border-t border-border bg-surface/40 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-8 md:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
