import { Reveal } from "./Reveal";
import { locations } from "@/lib/site-data";

export function Locations() {
  return (
    <section id="locations" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            SCN_06 // Network · Chennai
          </p>
          <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
            Six Branches
            <br />
            <span className="text-gradient-brand italic">Across Chennai.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-muted-foreground">
          One membership unlocks every Chennai branch — Velachery, ECR, OMR, Anna Nagar, Adyar,
          Nungambakkam.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l, i) => (
          <Reveal key={l.code} delay={i * 60}>
            <article className="group relative h-full bg-background p-8 transition-colors hover:bg-surface">
              <div className="mb-8 flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} / Branch
                </span>
                <span className="font-mono text-xs text-accent">{l.code}</span>
              </div>
              <h3 className="mb-2 text-3xl font-extrabold uppercase leading-none tracking-tight">
                {l.city}
              </h3>
              <p className="mb-2 text-sm text-muted-foreground">{l.area}</p>
              <p className="mb-8 text-xs text-muted-foreground/70">{l.country}</p>
              <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span>Hours</span>
                <span className="text-foreground">{l.hours}</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(`${l.city} ${l.area} Chennai`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-[10px] font-bold uppercase tracking-[0.25em] text-accent hover:underline"
              >
                Get directions →
              </a>
              <span className="absolute right-6 top-6 size-1.5 rounded-full bg-accent shadow-glow-accent transition-transform group-hover:scale-150" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
