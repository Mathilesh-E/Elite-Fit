import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { plans, durations, INR, type Duration } from "@/lib/site-data";

// Average Chennai premium-gym monthly rate (Cult, Talwalkars, Anytime tier).
const CHENNAI_AVG = 3200;

export function Pricing() {
  const [dur, setDur] = useState<Duration>(durations[0]);
  const price = (m: number) => Math.round(m * (1 - dur.discount));

  return (
    <section id="pricing" className="relative border-y border-border bg-surface/30 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            SCN_04 // Membership · Chennai
          </p>
          <h2 className="mb-6 text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
            Pick a plan.
            <br />
            <span className="text-gradient-brand italic animate-gradient-text">
              Lock the price.
            </span>
          </h2>
          <p className="mx-auto mb-4 max-w-md text-sm text-muted-foreground">
            Honest pricing — ₹1,099 to ₹3,499/month. Longer commitment = bigger savings. Cancel
            anytime. Zero joining fee.
          </p>
          {/* Special Offer Banner */}
          <div className="mx-auto mb-8 flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              <span className="size-1.5 rounded-full bg-accent animate-pulse" /> Student: extra 10%
              off
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" /> Corporate: GST
              invoice + 5% extra
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-green-400">
              <span className="size-1.5 rounded-full bg-green-400 animate-pulse" /> First month free
              on Annual plan
            </span>
          </div>

          {/* Duration switch */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-background p-1.5">
            {durations.map((d) => (
              <button
                key={d.id}
                onClick={() => setDur(d)}
                className={`group relative rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                  dur.id === d.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {d.label}
                {d.badge && (
                  <span
                    className={`ml-2 hidden text-[8px] tracking-[0.15em] md:inline ${
                      dur.id === d.id ? "text-accent" : "text-accent/70"
                    }`}
                  >
                    {d.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => {
            const monthly = price(p.monthly);
            const total = monthly * dur.months;
            const savesVsChennai = CHENNAI_AVG - monthly;

            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative flex flex-col overflow-hidden p-8 ${
                  p.black
                    ? "bg-foreground text-background"
                    : p.highlight
                      ? "glass-card hairline rounded-none"
                      : "border border-border bg-background"
                }`}
              >
                {p.highlight && (
                  <span className="absolute right-0 top-0 bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-primary-foreground">
                    Most picked
                  </span>
                )}
                <p
                  className={`mb-4 font-mono text-[10px] uppercase tracking-[0.3em] ${
                    p.black ? "opacity-60" : p.highlight ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {p.tag}
                </p>
                <h3 className="mb-3 text-3xl font-extrabold uppercase tracking-tight">{p.name}</h3>

                <div className="mb-2 flex items-baseline gap-2">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={`${p.id}-${dur.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-4xl font-extrabold tracking-tight"
                    >
                      {INR(monthly)}
                    </motion.span>
                  </AnimatePresence>
                  <span className={`text-sm ${p.black ? "opacity-60" : "text-muted-foreground"}`}>
                    /mo
                  </span>
                </div>

                {dur.months > 1 && (
                  <div
                    className={`mb-2 text-[11px] ${p.black ? "opacity-70" : "text-muted-foreground"}`}
                  >
                    {INR(total)} billed for {dur.months} months
                  </div>
                )}

                {savesVsChennai > 0 && !p.black && (
                  <div className="mb-6 inline-flex w-fit items-center gap-2 border border-accent/40 bg-accent/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Save {INR(savesVsChennai)}/mo vs Chennai avg
                  </div>
                )}
                {p.black && (
                  <div className="mb-6 inline-flex w-fit items-center gap-2 border border-background/30 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-80">
                    Invite-friendly · concierge tier
                  </div>
                )}

                <ul
                  className={`mb-10 flex-1 space-y-3 text-sm ${
                    p.black ? "opacity-90" : "text-muted-foreground"
                  }`}
                >
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-2 size-1 rounded-full ${
                          p.black ? "bg-background" : "bg-accent"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/consultation"
                  hash={p.id}
                  onClick={() =>
                    toast.success(`${p.name} · ${dur.label}`, {
                      description: `${INR(monthly)}/mo locked for ${dur.months} month${
                        dur.months > 1 ? "s" : ""
                      }. Book a free visit to activate.`,
                    })
                  }
                  className={`group/cta relative w-full overflow-hidden py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] transition-all ${
                    p.black
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : p.highlight
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border text-foreground hover:border-accent hover:text-accent"
                  }`}
                >
                  <span className="relative z-10">{p.cta} →</span>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 text-center text-xs text-muted-foreground md:grid-cols-4">
          <div>✓ All prices in INR · GST extra</div>
          <div>✓ Pause free up to 30 days/year</div>
          <div>✓ First visit &amp; InBody scan free</div>
          <div>✓ No lock-in · Cancel any time</div>
        </div>
      </div>
    </section>
  );
}
