import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/site-data";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            SCN_07 // Get In Touch
          </p>
          <h2 className="mb-8 text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
            Talk To A
            <br />
            <span className="text-gradient-brand italic">Concierge.</span>
          </h2>
          <p className="mb-10 max-w-md text-muted-foreground">
            Quick question, branch tour, or a private consultation — pick the channel that fits.
            Membership applications are handled privately on a dedicated page.
          </p>

          <motion.div
            className="space-y-6 border-t border-border pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Row label="Concierge" value={BRAND.email} />
            <Row label="Call / WhatsApp" value={BRAND.phone} />
            <Row label="Flagship" value={BRAND.flagship} />
            <Row label="Hours" value={BRAND.hours} />
          </motion.div>
        </motion.div>

        <motion.div
          className="grid gap-4"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ActionCard
            to="/contact"
            tag="General Enquiry"
            title="Send a Message"
            desc="For tours, partnerships, press and corporate enquiries."
            index={0}
          />
          <ActionCard
            to="/consultation"
            tag="Private · Membership"
            title="Book a Consultation"
            desc="Apply for Premium / Elite / Black membership — handled on a private page."
            index={1}
          />
          <ActionCard
            to="/tools/bmi"
            tag="Free Tool"
            title="BMI & Body-Fat Estimator"
            desc="Get your numbers in 30 seconds. No signup."
            index={2}
          />
          <div className="grid grid-cols-2 gap-4">
            <ActionCard
              to="/tools/diet-plan"
              tag="Free"
              title="Get Diet Plan"
              desc="Indian veg/non-veg macros."
              compact
              index={3}
            />
            <ActionCard
              to="/tools/workout-plan"
              tag="Free"
              title="Get Workout Plan"
              desc="3 or 5-day split."
              compact
              index={4}
            />
          </div>
          <motion.a
            href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(34, 211, 238, 0.15)" }}
            className="block border border-accent/40 bg-accent/5 p-5 text-center text-xs font-bold uppercase tracking-[0.25em] text-accent transition-colors"
          >
            WhatsApp Us Now →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      className="flex items-baseline justify-between gap-6"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-sm">{value}</span>
    </motion.div>
  );
}

function ActionCard({
  to,
  tag,
  title,
  desc,
  compact,
  index,
}: {
  to: "/contact" | "/consultation" | "/tools/bmi" | "/tools/diet-plan" | "/tools/workout-plan";
  tag: string;
  title: string;
  desc: string;
  compact?: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link
        to={to}
        className={`group glass-card hairline relative block overflow-hidden ${
          compact ? "p-5" : "p-6"
        } transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10`}
      >
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{tag}</p>
        <h3
          className={`mb-1 font-extrabold uppercase tracking-tight group-hover:text-accent transition-colors ${compact ? "text-lg" : "text-2xl"}`}
        >
          {title}
        </h3>
        <p className="text-xs text-muted-foreground">{desc}</p>
        <span className="absolute right-5 top-5 text-accent transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </motion.div>
  );
}
