import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    quote:
      "Walking into ELITEFIT Velachery feels like a flagship experience. Every coach, every protocol — engineered to perfection. My VO₂ max jumped 18% in six months.",
    name: "Arjun K.",
    role: "Startup Founder · Velachery Member",
    location: "Velachery, Chennai",
    rating: 5,
    initials: "AK",
  },
  {
    quote:
      "I've trained at gyms across Nungambakkam, Anna Nagar, Adyar. ELITEFIT is the first that treats data like an asset. The InBody scans and weekly nutrition coaching are next level.",
    name: "Priya R.",
    role: "Marathon Runner · Pro Member",
    location: "Anna Nagar, Chennai",
    rating: 5,
    initials: "PR",
  },
  {
    quote:
      "The recovery lounge alone justifies the Black membership. Cryo chamber after a hard day of surgery — I leave completely reset. Zero fatigue.",
    name: "Dr. Ramesh M.",
    role: "Cardiac Surgeon · Black Member",
    location: "Adyar, Chennai",
    rating: 5,
    initials: "RM",
  },
  {
    quote:
      "As an IT manager juggling work and family in OMR, ELITEFIT's lunch-hour slots and Women's Strong program changed everything. I'm finally consistent.",
    name: "Kavitha S.",
    role: "IT Manager · Women's Strong",
    location: "Sholinganallur, Chennai",
    rating: 5,
    initials: "KS",
  },
  {
    quote:
      "Coach Praveen had me deadlifting my bodyweight in 8 weeks. The coaching quality here is genuinely world-class — not just Chennai, globally.",
    name: "Suresh T.",
    role: "Software Engineer · Hypertrophy Protocol",
    location: "ECR, Chennai",
    rating: 5,
    initials: "ST",
  },
  {
    quote:
      "Corporate Reset was perfect. Lower back pain from 10 years of desk work — gone in 6 weeks. The lunch-hour HIIT slots fit perfectly around my meetings.",
    name: "Navin P.",
    role: "Software Architect · Corporate Reset",
    location: "Nungambakkam, Chennai",
    rating: 5,
    initials: "NP",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: (i: number) => ({
    opacity: 0,
    y: 40,
    x: i % 2 === 0 ? -20 : 20,
    scale: 0.94,
    filter: "blur(4px)",
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.19, 1, 0.22, 1] },
  },
};

const avatarColors = [
  "from-purple-600 to-indigo-600",
  "from-cyan-500 to-blue-600",
  "from-pink-500 to-rose-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-amber-500",
  "from-violet-600 to-purple-600",
];

export function Testimonials() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-32">
      {/* Ambient */}
      <div className="pointer-events-none absolute -left-32 top-1/3 size-[400px] rounded-full bg-primary/10 blur-[140px]" />

      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <motion.p
            className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            SCN_05 // Testimony
          </motion.p>
          <motion.h2
            className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          >
            From the
            <br />
            <span className="text-gradient-brand italic animate-gradient-text">Inner Circle.</span>
          </motion.h2>
        </div>

        {/* Rating block */}
        <motion.div
          className="flex items-center gap-4 md:text-right"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="w-px h-12 bg-border/50 hidden md:block" />
          <div>
            <div className="font-mono text-4xl font-bold text-gradient-brand animate-gradient-text">4.97</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="text-accent mr-1">★★★★★</span>2,400+ Chennai reviews
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
      >
        {reviews.map((r, i) => (
          <motion.figure
            key={r.name + i}
            custom={i}
            variants={itemVariants}
            className="glass-card relative flex flex-col p-7 rounded-2xl hover:border-accent/40 transition-all duration-500 hover:shadow-xl hover:shadow-accent/8 group cursor-default"
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Quote mark */}
            <motion.span
              className="absolute right-5 top-3 font-display text-8xl leading-none text-primary/20 group-hover:text-accent/25 transition-colors duration-500 select-none"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
            >
              "
            </motion.span>

            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.3em] text-accent">
              R/0{i + 1}
            </p>

            <blockquote className="mb-6 flex-1 text-balance text-sm leading-relaxed text-foreground/90 group-hover:text-foreground transition-colors">
              {r.quote}
            </blockquote>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-4">
              {[...Array(r.rating)].map((_, j) => (
                <motion.span
                  key={j}
                  className="text-accent"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + j * 0.08, type: "spring", stiffness: 260, damping: 18 }}
                >
                  ★
                </motion.span>
              ))}
            </div>

            <figcaption className="border-t border-border/40 pt-4 flex items-center gap-3">
              {/* Avatar */}
              <div
                className={`grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} text-white font-bold text-[11px]`}
              >
                {r.initials}
              </div>
              <div>
                <div className="text-sm font-bold uppercase tracking-tight group-hover:text-accent transition-colors">
                  {r.name}
                </div>
                <div className="text-[10px] text-muted-foreground leading-tight">{r.role}</div>
                <div className="text-[9px] text-accent/60 mt-0.5 font-mono">{r.location}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
