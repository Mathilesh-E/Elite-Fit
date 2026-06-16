const words = [
  "DISCIPLINE",
  "STRENGTH",
  "RECOVERY",
  "INTELLIGENCE",
  "PERFORMANCE",
  "LONGEVITY",
  "MASTERY",
];

export function Marquee() {
  const row = [...words, ...words, ...words];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-border bg-background py-8 [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]"
    >
      <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap hover:[animation-play-state:paused] cursor-pointer">
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-5xl font-extrabold uppercase tracking-tighter text-foreground/10 transition-colors hover:text-accent/30 md:text-7xl"
          >
            {w}
            <span className="size-2 rounded-full bg-accent/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
