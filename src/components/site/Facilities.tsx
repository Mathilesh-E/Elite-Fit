import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
const strengthImg = images.facilityStrength;
const yogaImg = images.facilityYoga;
const recoveryImg = images.facilityRecovery;
const cardioImg = images.facilityCardio;
const boxingImg = images.facilityBoxing;
const pilatesImg = images.facilityPilates;
const cryoImg = images.facilityCryo;

type F = {
  title: string;
  tag: string;
  img: string;
  detail: string;
  stat: string;
};

const items: F[] = [
  {
    title: "Strength Arena",
    tag: "Technogym Obsidian · calibrated steel",
    img: strengthImg,
    detail:
      "10,000 sq ft of force-plate platforms, GHDs, reverse hypers and competition-grade racks.",
    stat: "12k sq ft",
  },
  {
    title: "Zenith Yoga",
    tag: "Heated studio · ERYT instructors",
    img: yogaImg,
    detail: "38°C heated studio with seven daily formats — Vinyasa, Yin, Ashtanga, breathwork.",
    stat: "7 styles",
  },
  {
    title: "Hyper-Recovery",
    tag: "Cryo · sauna · red-light",
    img: recoveryImg,
    detail: "−110°C cryo chamber, Finnish sauna, NormaTec compression and red-light therapy.",
    stat: "−110°C",
  },
  {
    title: "Cardio Arena",
    tag: "Curved-belt · infinity treadmills",
    img: cardioImg,
    detail:
      "Climate-tuned air, curved-belt treadmills, indoor running track and VO₂ testing booth.",
    stat: "40 stations",
  },
  {
    title: "Boxing Theatre",
    tag: "Olympic ring · sensor bags",
    img: boxingImg,
    detail:
      "Olympic-spec ring, sensor-tracked heavy bags, BoxStar reaction trainers and coach pads.",
    stat: "Olympic ring",
  },
  {
    title: "Pilates Reformer",
    tag: "Studio of seven · instructor-led",
    img: pilatesImg,
    detail:
      "Seven Balanced Body reformers, semi-private classes capped at six athletes per session.",
    stat: "6 per class",
  },
  {
    title: "Cryo & Steam",
    tag: "Plunge · eucalyptus steam",
    img: cryoImg,
    detail:
      "Sub-zero plunge pools, eucalyptus steam rooms and infrared therapy cabins on rotation.",
    stat: "365 days",
  },
];

export function Facilities() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="facilities" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-16 flex items-end justify-between gap-6">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            SCN_01 // Facilities
          </p>
          <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl">
            Sanctuaries
            <br />
            <span className="text-gradient-brand italic">of Power.</span>
          </h2>
        </div>
        <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
          Seven engineered zones across strength, conditioning, wellness and recovery. Hover any
          zone — every detail expands.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
        {items.map((f, i) => {
          const isActive = active === i;
          const big = i === 0;
          return (
            <Link
              key={f.title}
              to="/"
              hash="contact"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`group relative block overflow-hidden border border-border bg-surface transition-all duration-700 ease-[var(--ease-out-expo)] ${
                big ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
              } ${isActive ? "z-10 md:scale-[1.02] md:shadow-[0_30px_80px_-20px_color-mix(in_oklab,var(--primary)_45%,transparent)]" : ""}`}
              style={{ minHeight: big ? 460 : 220 }}
            >
              <img
                src={f.img}
                alt={f.title}
                width={1280}
                height={832}
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] ${
                  isActive ? "scale-110" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />

              <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                <span className="size-1 animate-pulse rounded-full bg-accent" />0{i + 1}
              </div>
              <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/70">
                {f.stat}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3
                  className={`mb-1 font-extrabold uppercase tracking-tight ${
                    big ? "text-3xl md:text-4xl" : "text-base md:text-lg"
                  }`}
                >
                  {f.title}
                </h3>
                <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-accent/80">
                  {f.tag}
                </p>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)]"
                  style={{
                    gridTemplateRows: isActive ? "1fr" : "0fr",
                    opacity: isActive ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="text-xs text-muted-foreground md:text-sm">{f.detail}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                      Tour this zone →
                    </span>
                  </div>
                </div>
              </div>

              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background:
                    "linear-gradient(120deg, transparent 40%, color-mix(in oklab, var(--accent) 18%, transparent) 50%, transparent 60%)",
                }}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
