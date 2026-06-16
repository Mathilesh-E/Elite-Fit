import { useCallback, useRef, useState, type PointerEvent } from "react";
import { images } from "@/lib/images";
const beforeImg = images.transformBefore;
const afterImg = images.transformAfter;
import { Reveal } from "./Reveal";

export function Transformation() {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromEvent = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, next)));
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromEvent(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    updateFromEvent(e.clientX);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/20 py-32">
      <div className="absolute -right-40 top-1/2 size-[500px] -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="absolute -left-40 top-1/3 size-[400px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            SCN_06 // Transformations
          </p>
          <h2 className="mb-8 text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
            Engineered
            <br />
            <span className="text-gradient-brand italic">Results.</span>
          </h2>
          <p className="mb-10 max-w-md text-muted-foreground">
            Measurable change, audited monthly. Our average Elite member loses 7.4% body fat and
            adds 11kg to compound lifts in the first 90 days. Drag the slider — real member, real
            protocol.
          </p>
          <div className="grid grid-cols-3 gap-6 border-y border-border py-8">
            <Stat value="−7.4%" label="Avg. body fat" />
            <Stat value="+11kg" label="Compound PR" />
            <Stat value="92%" label="Goal completion" />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative">
            <div
              ref={wrapRef}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="hairline relative aspect-[4/5] cursor-ew-resize touch-none select-none overflow-hidden border border-border bg-background"
            >
              <img
                src={afterImg}
                alt="After 12-week protocol"
                width={800}
                height={1000}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <img
                src={beforeImg}
                alt="Before protocol"
                width={800}
                height={1000}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              />

              {/* labels */}
              <span className="absolute left-4 top-4 border border-border bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur">
                Day 0
              </span>
              <span className="absolute right-4 top-4 border border-accent/40 bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-accent backdrop-blur">
                Day 90
              </span>

              {/* divider */}
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-accent to-transparent"
                style={{ left: `${pos}%` }}
              />
              <div
                className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent bg-background/80 text-[10px] font-bold tracking-widest text-accent shadow-glow-accent backdrop-blur"
                style={{ left: `${pos}%` }}
                aria-hidden
              >
                ⇆
              </div>
            </div>
            <div className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Member #BI-024 · 12-week protocol · Drag to compare
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-mono text-3xl font-bold text-accent">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
