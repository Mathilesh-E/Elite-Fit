const logos = [
  "TECHNOGYM",
  "PRECOR",
  "WHOOP",
  "GARMIN",
  "FORBES",
  "GQ",
  "MEN'S HEALTH",
  "VOGUE",
  "BLOOMBERG",
  "WIRED",
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface/30 py-10">
      <p className="mx-auto mb-6 max-w-7xl px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        Featured in · Trusted by
      </p>
      <div className="relative overflow-hidden">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap px-8">
          {[...logos, ...logos].map((l, i) => (
            <span
              key={`${l}-${i}`}
              className="text-lg font-extrabold tracking-[0.2em] text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {l}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
}
