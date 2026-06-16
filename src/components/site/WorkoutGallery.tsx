import { useState } from "react";
import { images } from "@/lib/images";
const deadlift = images.workoutDeadlift;
const boxing = images.workoutBoxing;
const hiit = images.workoutHiit;
const ropes = images.workoutRopes;
const kettlebell = images.workoutKettlebell;
import { Reveal } from "./Reveal";

const shots = [
  { src: deadlift, label: "Deadlift", tag: "Strength" },
  { src: boxing, label: "Combat", tag: "Boxing" },
  { src: hiit, label: "Plyometrics", tag: "HIIT" },
  { src: ropes, label: "Battle Ropes", tag: "Conditioning" },
  { src: kettlebell, label: "Kettlebell", tag: "Power" },
];

// Duplicate for seamless marquee
const marquee = [...shots, ...shots];

export function WorkoutGallery() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="moments"
      className="relative overflow-hidden border-y border-border bg-background py-32"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-1/4 size-[420px] rounded-full bg-primary/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 size-[460px] rounded-full bg-accent/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                SCN_05 // Moments
              </p>
              <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
                Inside The
                <br />
                <span className="text-gradient-brand italic">Arena.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Captured live — heavy iron, sharp combat, plyometric thunder. Hover the frames. Tap to
              feature.
            </p>
          </div>
        </Reveal>

        {/* Featured frame */}
        <Reveal delay={120}>
          <div className="relative mb-8 aspect-[16/9] overflow-hidden border border-border bg-surface">
            {shots.map((s, i) => (
              <img
                key={s.label}
                src={s.src}
                alt={`${s.label} — ${s.tag}`}
                width={1280}
                height={720}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.4s] ease-[var(--ease-out-expo)] ${
                  active === i ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
                }`}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="pointer-events-none absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              REC · 00:{(12 + active * 7).toString().padStart(2, "0")}
              <span className="ml-2 inline-block size-1.5 animate-pulse rounded-full bg-accent align-middle" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 md:p-10">
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {String(active + 1).padStart(2, "0")} / {shots.length}
                </p>
                <h3 className="text-3xl font-extrabold uppercase tracking-tight md:text-5xl">
                  {shots[active].label}
                </h3>
              </div>
              <span className="border border-accent/40 bg-background/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-accent backdrop-blur">
                {shots[active].tag}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Thumb grid */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {shots.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Show ${s.label}`}
              className={`group relative aspect-[4/5] overflow-hidden border transition-all duration-500 ${
                active === i
                  ? "border-accent shadow-glow-accent"
                  : "border-border opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={s.src}
                alt={s.label}
                width={400}
                height={500}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
              <span className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-[0.25em] text-foreground">
                {s.tag}
              </span>
            </button>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="relative mt-16 overflow-hidden border-y border-border py-6">
          <div className="flex w-max gap-10 animate-[marquee_40s_linear_infinite]">
            {marquee.map((s, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center gap-4 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
              >
                <span className="size-1.5 rounded-full bg-accent" />
                <span className="text-foreground">{s.label}</span>
                <span>·</span>
                <span>{s.tag}</span>
                <span>·</span>
                <span>elitefit/ai</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
