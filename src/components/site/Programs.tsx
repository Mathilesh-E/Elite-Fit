import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { programs, INR } from "@/lib/site-data";

const filters = ["All", "Strength", "Conditioning", "Wellness", "Performance"] as const;

export function Programs() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? programs : programs.filter((p) => p.cat === active);

  return (
    <section id="programs" className="relative border-y border-border bg-surface/20 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              SCN_02 // Programs
            </p>
            <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
              Engineered
              <br />
              <span className="text-gradient-brand italic animate-gradient-text">Protocols.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              From fat loss to powerlifting — every protocol is built around your goal, not a
              template.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <motion.button
                key={f}
                onClick={() => setActive(f)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 ${
                  active === f
                    ? "border-accent bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 35, x: i % 2 === 0 ? -25 : 25 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              exit={{ opacity: 0, y: 35 }}
              transition={{ duration: 0.75, delay: (i % 3) * 0.08, ease: [0.19, 1, 0.22, 1] }}
              layout
            >
              <Link
                to="/programs/$id"
                params={{ id: p.id }}
                className="group relative block overflow-hidden bg-background transition-colors hover:bg-surface"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    initial={{ filter: "blur(10px)" }}
                    whileInView={{ filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    <span>P/{(i + 1).toString().padStart(2, "0")}</span>
                    <span className="text-accent">{p.cat}</span>
                  </div>
                  <h3 className="mb-2 text-2xl font-extrabold uppercase leading-tight tracking-tight group-hover:text-accent transition-colors">
                    {p.name}
                  </h3>
                  <p className="mb-4 text-xs text-muted-foreground">{p.tagline}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>{p.weeks}</span>
                    <span>{p.level}</span>
                  </div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                    {INR(p.pricePerMonth)}/mo
                  </div>
                  <motion.span
                    className="inline-flex text-[10px] font-bold uppercase tracking-[0.25em] text-accent"
                    whileHover={{ letterSpacing: "0.35em" }}
                  >
                    View Protocol →
                  </motion.span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
