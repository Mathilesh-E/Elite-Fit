import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { trainers } from "@/lib/site-data";
import { INR } from "@/lib/site-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.93, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
  },
};

export function Trainers() {
  return (
    <section id="trainers" className="relative mx-auto max-w-7xl px-6 py-32">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 size-[380px] rounded-full bg-primary/12 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 size-[320px] rounded-full bg-accent/8 blur-[120px]" />

      <motion.div
        className="relative mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
      >
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          SCN_03 // Coaches
        </p>
        <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
          Hand-Picked.
          <br />
          <span className="text-gradient-brand italic animate-gradient-text">Chennai's Elite.</span>
        </h2>
        <p className="mt-4 max-w-lg text-sm text-muted-foreground">
          Every trainer is certified, experienced and personally selected to coach Chennai's most
          driven athletes. Book a session or lock in a full program.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {trainers.map((t, i) => (
          <motion.div
            key={t.id}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Link
              to="/trainers/$id"
              params={{ id: t.id }}
              className="group relative block overflow-hidden border border-border bg-surface rounded-2xl transition-all hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-2">
                <img
                  src={t.img}
                  alt={`${t.name} — ${t.role}`}
                  width={640}
                  height={853}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Accent hover overlay */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(to top, rgba(34,211,238,0.12) 0%, transparent 60%)",
                  }}
                />

                {/* Coach ID badge */}
                <motion.div
                  className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.3em] text-accent"
                  initial={{ opacity: 0, y: -8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  C/0{i + 1}
                </motion.div>

                {/* Price badge */}
                <motion.div
                  className="absolute right-4 top-4 rounded-full border border-accent/50 bg-black/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-accent backdrop-blur"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                >
                  {INR(t.pricePerSession)}/session
                </motion.div>

                {/* Language tags bottom-left on hover */}
                <div className="absolute bottom-4 left-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  {t.languages.slice(0, 2).map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full bg-black/60 border border-white/20 px-2 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/70 backdrop-blur"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info panel */}
              <div className="p-5">
                <h3 className="text-xl font-extrabold uppercase tracking-tight group-hover:text-accent transition-colors duration-300">
                  {t.name}
                </h3>
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.role} · {t.cert}
                </p>
                <p className="mb-4 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {t.bio}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {t.spec.map((s) => (
                    <span
                      key={s}
                      className="border border-border/60 bg-surface-2/50 px-2 py-1 text-[9px] uppercase tracking-widest text-muted-foreground rounded-md transition-all group-hover:border-accent/30"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <motion.span
                  className="inline-flex text-[10px] font-bold uppercase tracking-[0.25em] text-accent transition-all"
                  whileHover={{ letterSpacing: "0.35em" }}
                >
                  View profile &amp; book →
                </motion.span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
