import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";

const sectionLinks = [
  { href: "#facilities", label: "Facilities" },
  { href: "#programs", label: "Programs" },
  { href: "#tour", label: "Tour" },
  { href: "#calorie", label: "Burn" },
  { href: "#pricing", label: "Pricing" },
] as const;

const pageLinks = [
  { to: "/tools/recommend" as const, label: "Plan" },
  { to: "/tools/membership-card" as const, label: "Card" },
  { to: "/contact" as const, label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onHome = path === "/";

  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "";
      for (const l of sectionLinks) {
        const el = document.querySelector(l.href);
        if (el) {
          const rect = (el as HTMLElement).getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) current = l.href;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  useEffect(() => {
    setScrolled(!onHome);
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b transition-all duration-500 ${
        scrolled || open
          ? "h-16 border-border bg-background/85 backdrop-blur-xl"
          : "h-20 border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <span className="font-display text-xl font-extrabold italic tracking-tighter">
            ELITE<span className="text-accent">FIT</span>
          </span>
        </Link>

        <div className="hidden gap-7 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground md:flex">
          {sectionLinks.map((l) => (
            <a
              key={l.href}
              href={onHome ? l.href : `/${l.href}`}
              className={`group relative py-1 transition-colors hover:text-foreground ${
                active === l.href ? "text-foreground" : ""
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-transform duration-300 origin-left ${
                  active === l.href
                    ? "w-full scale-x-100"
                    : "w-full scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
          {pageLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group relative py-1 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-transform duration-300 origin-left ${
                      isActive ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/consultation"
            className="group relative hidden items-center overflow-hidden bg-foreground px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent md:inline-flex"
          >
            Join Now
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid size-10 place-items-center border border-border md:hidden"
          >
            <span className="relative block size-4">
              <span
                className={`absolute left-0 top-1 h-[1.5px] w-4 bg-foreground transition-transform ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[11px] h-[1.5px] w-4 bg-foreground transition-transform ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="absolute left-0 right-0 top-full overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              {sectionLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={onHome ? l.href : `/${l.href}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="border-b border-border py-4 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-accent"
                >
                  {l.label}
                </motion.a>
              ))}
              {pageLinks.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3, delay: (sectionLinks.length + i) * 0.04 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-border block py-4 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{
                  duration: 0.3,
                  delay: (sectionLinks.length + pageLinks.length) * 0.04,
                }}
              >
                <Link
                  to="/consultation"
                  onClick={() => setOpen(false)}
                  className="mt-6 block bg-foreground px-5 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent"
                >
                  Book Consultation →
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
