import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";
import { BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ELITEFIT Chennai" },
      {
        name: "description",
        content: `Get in touch with ELITEFIT Chennai. Email ${BRAND.email} or WhatsApp ${BRAND.phone}.`,
      },
      { property: "og:title", content: "Contact ELITEFIT Chennai" },
      {
        property: "og:description",
        content: "Reach our concierge for tours, partnerships, press and corporate enquiries.",
      },
    ],
  }),
  component: ContactPage,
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

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [shake, setShake] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const phone = data.get("phone") as string;
    const message = data.get("message") as string;

    if (!name || !email || !phone || !message || message.length < 5) {
      setShake(true);
      toast.error("Please fill in all fields correctly", {
        description: "All fields are required and message must be at least 5 characters.",
      });
      window.setTimeout(() => setShake(false), 600);
      return;
    }

    setSent(true);
    toast.success(`Message received, ${name.split(" ")[0]}`, {
      description: "Our concierge will reply within 24 hours.",
    });
    form.reset();
    window.setTimeout(() => setSent(false), 4000);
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
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          General · Public
        </p>
        <h1 className="mt-2 text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
          Contact
          <br />
          <span className="text-gradient-brand italic">Concierge.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          For branch tours, press, partnerships, and corporate wellness enquiries. For membership
          applications, please use the{" "}
          <Link to="/consultation" className="text-accent underline">
            private consultation page
          </Link>
          .
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[5fr_7fr]">
          <div className="space-y-8">
            <Row label="Email" value={BRAND.email} />
            <Row label="Call / WhatsApp" value={BRAND.phone} />
            <Row label="Flagship" value={BRAND.flagship} />
            <Row label="Hours" value={BRAND.hours} />
            <div className="border-t border-border pt-8">
              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-accent/40 bg-accent/5 p-5 text-center text-xs font-bold uppercase tracking-[0.25em] text-accent hover:bg-accent/10"
              >
                WhatsApp Us Now →
              </a>
            </div>
          </div>

          <motion.form
            onSubmit={onSubmit}
            variants={formVariants}
            initial="hidden"
            animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : "visible"}
            transition={{ duration: 0.5 }}
            className="glass-card hairline space-y-6 p-10"
          >
            <Field id="name" label="Name" placeholder="Your full name" />
            <Field id="email" label="Email" type="email" placeholder="you@domain.com" />
            <Field id="phone" label="Phone" placeholder="+91 9xxxxxxxxx" />

            <motion.div variants={inputVariants}>
              <label
                htmlFor="topic"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Topic
              </label>
              <select
                id="topic"
                name="topic"
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              >
                <option>Branch Tour</option>
                <option>Corporate Wellness</option>
                <option>Press / Media</option>
                <option>Partnership</option>
                <option>Feedback</option>
              </select>
            </motion.div>

            <motion.div variants={inputVariants}>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              />
            </motion.div>

            <motion.button
              type="submit"
              variants={inputVariants}
              whileHover={{ scaleX: 0.95, scaleY: 1.05 }}
              whileTap={{ scaleX: 1.05, scaleY: 0.95 }}
              transition={{ type: "spring", stiffness: 450, damping: 14 }}
              className="w-full bg-primary py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground"
            >
              {sent ? "Received · We'll reply within 24h" : "Send Message"}
            </motion.button>
          </motion.form>
        </div>
      </section>
      <Footer />
      <AIConcierge />
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-lg">{value}</p>
    </div>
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
