import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 font-display text-2xl font-extrabold italic tracking-tighter">
              ELITE<span className="text-accent">FIT</span>
            </div>
            <p className="mb-8 max-w-sm text-muted-foreground">
              Chennai's friendly serious gym. Six branches. One promise — show up, we'll meet you
              halfway.
            </p>
            <div className="flex gap-3">
              {["IG", "X", "LI", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="grid size-10 place-items-center border border-border text-xs font-bold transition-colors hover:border-primary hover:text-accent"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Platform"
            items={[
              { label: "Programs", to: "/" as const, hash: "#programs" },
              { label: "Trainers", to: "/" as const, hash: "#trainers" },
              { label: "Locations", to: "/" as const, hash: "#locations" },
              { label: "Pricing", to: "/" as const, hash: "#pricing" },
            ]}
          />
          <FooterColAny
            title="Tools & Contact"
            items={[
              { label: "BMI Calculator", to: "/tools/bmi" },
              { label: "Free Diet Plan", to: "/tools/diet-plan" },
              { label: "Free Workout Plan", to: "/tools/workout-plan" },
              { label: "Contact", to: "/contact" },
              { label: "Book Consultation", to: "/consultation" },
            ]}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:grid-cols-3">
          <div>{BRAND.flagship}</div>
          <div>
            {BRAND.email} · {BRAND.phone}
          </div>
          <div className="md:text-right">{BRAND.hours}</div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-border py-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex-row">
          <span>© 2026 ELITEFIT · Chennai · All Rights Reserved</span>
          <span>Privacy // Terms // Cookies</span>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="select-none whitespace-nowrap text-center font-display text-[clamp(4rem,18vw,16rem)] font-extrabold italic leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,var(--accent)_25%,transparent)]">
          ELITEFIT
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; to: "/"; hash: string }[];
}) {
  return (
    <div>
      <h4 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em]">{title}</h4>
      <ul className="space-y-3 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              to={i.to}
              hash={i.hash.replace("#", "")}
              className="transition-colors hover:text-foreground"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterColAny({
  title,
  items,
}: {
  title: string;
  items: {
    label: string;
    to: "/tools/bmi" | "/tools/diet-plan" | "/tools/workout-plan" | "/contact" | "/consultation";
  }[];
}) {
  return (
    <div>
      <h4 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em]">{title}</h4>
      <ul className="space-y-3 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to} className="transition-colors hover:text-foreground">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
