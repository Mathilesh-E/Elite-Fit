import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";
import { BRAND, INR, plans, locations } from "@/lib/site-data";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Private Consultation — ELITEFIT Chennai" },
      {
        name: "description",
        content:
          "Apply for ELITEFIT membership. Premium, Elite or Black. Private 1:1 consultation in Chennai.",
      },
      { name: "robots", content: "noindex,follow" },
      { property: "og:title", content: "Private Consultation · ELITEFIT Chennai" },
      {
        property: "og:description",
        content: "Apply for membership. Concierge responds within 24 hours.",
      },
    ],
  }),
  component: ConsultationPage,
});

const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const inputVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] } },
};

function ConsultationPage() {
  const [sent, setSent] = useState(false);
  const [planId, setPlanId] = useState<string>(plans[1].id);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hash.replace("#", "");
    const match = plans.find((p) => p.id === h);
    if (match) setPlanId(match.id);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const phone = data.get("phone") as string;

    if (!name || !email || !phone || phone.length < 8) {
      setShake(true);
      toast.error("Please fill in all fields correctly", {
        description: "Name, email, and a valid phone number are required.",
      });
      window.setTimeout(() => setShake(false), 600);
      return;
    }

    setSent(true);
    toast.success(`Application received, ${name.split(" ")[0]}`, {
      description: "A concierge will respond within 24 hours.",
    });
    form.reset();
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link
          to="/"
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent hover:underline"
        >
          ← Home
        </Link>
        <div className="mt-6 flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            Private · Membership Application
          </span>
          <span className="size-1.5 animate-pulse rounded-full bg-accent" />
        </div>
        <h1 className="mt-2 text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
          Book Your
          <br />
          <span className="text-gradient-brand italic">Consultation.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A 45-minute 1:1 with a senior coach — goal mapping, InBody scan, branch tour and
          membership match. Strictly by appointment. All information is held in confidence.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[5fr_7fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              Select Membership
            </p>
            <div className="mt-4 space-y-3">
              {plans.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlanId(p.id)}
                  className={`block w-full border p-4 text-left transition-colors ${
                    planId === p.id
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-foreground/40"
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-lg font-extrabold uppercase tracking-tight">
                      {p.name}
                    </span>
                    <span className="font-mono text-sm">{INR(p.monthly)}/mo</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{p.tag}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Concierge
              </p>
              <p>{BRAND.email}</p>
              <p>{BRAND.phone}</p>
            </div>
          </div>

          <motion.form
            onSubmit={onSubmit}
            variants={formVariants}
            initial="hidden"
            animate="visible"
            style={{ x: 0 }}
            animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="glass-card hairline space-y-6 p-10"
          >
            <input type="hidden" name="plan" value={planId} />
            <Field id="name" label="Full Name" placeholder="e.g. Karthik Raj" />
            <Field id="email" label="Email" type="email" placeholder="you@domain.com" />
            <Field id="phone" label="Phone (WhatsApp preferred)" placeholder="+91 9xxxxxxxxx" />

            <motion.div variants={inputVariants}>
              <label
                htmlFor="branch"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Preferred Branch
              </label>
              <select
                id="branch"
                name="branch"
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              >
                {locations.map((l) => (
                  <option key={l.code}>
                    {l.city} · {l.area}
                  </option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={inputVariants}>
              <label
                htmlFor="goal"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Primary Goal
              </label>
              <select
                id="goal"
                name="goal"
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              >
                <option>Fat Loss</option>
                <option>Strength & Hypertrophy</option>
                <option>Body Recomposition</option>
                <option>Athletic Performance</option>
                <option>Recovery & Wellness</option>
                <option>Corporate Wellness (Team)</option>
              </select>
            </motion.div>

            <motion.div variants={inputVariants}>
              <label
                htmlFor="when"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Preferred Slot
              </label>
              <select
                id="when"
                name="when"
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              >
                <option>Today / Tomorrow</option>
                <option>This week</option>
                <option>This weekend</option>
                <option>Next week</option>
              </select>
            </motion.div>

            <motion.div variants={inputVariants}>
              <label
                htmlFor="notes"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Anything we should know? (injuries, medical, etc.)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              />
            </motion.div>

            <motion.p
              variants={inputVariants}
              className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
            >
              By submitting, you agree to be contacted by our concierge. Your data stays private.
            </motion.p>
            <motion.button
              type="submit"
              variants={inputVariants}
              whileHover={{ scaleX: 0.95, scaleY: 1.05 }}
              whileTap={{ scaleX: 1.05, scaleY: 0.95 }}
              transition={{ type: "spring", stiffness: 450, damping: 14 }}
              className="group relative w-full overflow-hidden bg-primary py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground"
            >
              {sent ? "Received · We'll be in touch" : "Submit Application"}
            </motion.button>
          </motion.form>
        </div>
      </section>
      <Footer />
      <AIConcierge />
    </main>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <motion.div variants={inputVariants}>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="w-full border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/40 focus:border-accent focus:outline-none"
      />
    </motion.div>
  );
}
