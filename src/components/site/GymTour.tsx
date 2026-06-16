import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { SplitText } from "./SplitText";
import { Panorama360 } from "./Panorama360";
import { images } from "@/lib/images";
import { Dumbbell, Heart, Zap, Target, Leaf } from "lucide-react";

type Zone = {
  id: string;
  name: string;
  tag: string;
  pano: string;
  icon: React.FC<{ className?: string }>;
  accentColor: string;
  facilities: string[];
  equipment: string[];
  trainer: { name: string; specialty: string; id: string };
  highlight: string;
};

const zones: Zone[] = [
  {
    id: "cardio",
    name: "Cardio Arena",
    tag: "VO₂ Engineered",
    pano: images.panoCardio,
    icon: Heart,
    accentColor: "#ef4444",
    facilities: ["Climate-controlled air at 22°C", "Indoor 200m running track", "VO₂ testing booth"],
    equipment: ["Curved-belt treadmills", "Concept2 rowers", "StairMasters", "Air assault bikes"],
    trainer: { name: "Divya", specialty: "Sports Physio & Cardio", id: "divya-n" },
    highlight: "40 cardio stations",
  },
  {
    id: "strength",
    name: "Strength Floor",
    tag: "Calibrated Steel",
    pano: images.panoStrength,
    icon: Dumbbell,
    accentColor: "#8b5cf6",
    facilities: ["12 competition power racks", "Force plate platforms", "Deadlift pit"],
    equipment: ["Eleiko barbells & plates", "Hammer Strength machines", "Reverse hypers", "GHD benches"],
    trainer: { name: "Praveen", specialty: "Hypertrophy & Powerlifting", id: "praveen-raj" },
    highlight: "12,000 sq ft",
  },
  {
    id: "crossfit",
    name: "CrossFit Arena",
    tag: "CF Affiliated Box",
    pano: images.panoCrossfit,
    icon: Zap,
    accentColor: "#f59e0b",
    facilities: ["Rig with 12 pull-up stations", "Rope climb towers", "Sled push track"],
    equipment: ["Kettlebells 8–48 kg", "Wall balls 9–20 kg", "Gymnastic rings", "Assault bikes"],
    trainer: { name: "Suresh", specialty: "CrossFit L3 Coach", id: "suresh-m" },
    highlight: "12 stations",
  },
  {
    id: "boxing",
    name: "Boxing Theatre",
    tag: "Olympic Spec Ring",
    pano: images.panoBoxing,
    icon: Target,
    accentColor: "#22d3ee",
    facilities: ["Olympic competition ring", "Sensor-tracked heavy bag wall", "Padded coach corner"],
    equipment: ["BoxStar reaction pads", "Speed bags (8 stations)", "Heavy bags 30–60 kg", "Custom ELITEFIT gloves"],
    trainer: { name: "Navin", specialty: "Boxing & Conditioning", id: "navin-k" },
    highlight: "Olympic ring",
  },
  {
    id: "yoga",
    name: "Zenith Yoga",
    tag: "Heated 38°C",
    pano: images.panoYoga,
    icon: Leaf,
    accentColor: "#10b981",
    facilities: ["Infrared-heated floor at 38°C", "Breathwork feature wall", "Sound bath corner"],
    equipment: ["Mysore mats (Manduka)", "Bolsters & straps", "Yoga wheels", "Himalayan singing bowls"],
    trainer: { name: "Priya", specialty: "Yoga & Breathwork", id: "priya-s" },
    highlight: "7 daily formats",
  },
];

export function GymTour() {
  const [active, setActive] = useState(zones[0]);

  return (
    <section id="tour" className="relative mx-auto max-w-7xl px-6 py-32">
      {/* Ambient glow behind section */}
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[500px] rounded-full bg-primary/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/3 size-[400px] rounded-full bg-accent/8 blur-[130px]" />

      <div className="relative mb-16">
        <motion.p
          className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          SCN_08 // 360° Virtual Tour
        </motion.p>
        <SplitText
          as="h2"
          mode="word"
          text="Walk every zone."
          className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl"
        />
        <SplitText
          as="p"
          mode="word"
          step={0.025}
          delay={0.25}
          text="Drag inside the panorama — just like Google Street View. Explore every corner of our Chennai flagship before you visit."
          className="mt-4 max-w-xl text-sm text-muted-foreground"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Zone selector */}
        <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
          {zones.map((z, i) => {
            const isActive = z.id === active.id;
            const Icon = z.icon;
            return (
              <motion.button
                key={z.id}
                onClick={() => setActive(z)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                whileHover={{ x: 4 }}
                className={`group relative shrink-0 overflow-hidden border px-4 py-4 text-left transition-all duration-500 rounded-lg ${
                  isActive
                    ? "border-accent/60 bg-surface text-foreground shadow-lg shadow-accent/10"
                    : "border-border bg-surface/40 text-muted-foreground hover:border-foreground/30 hover:text-foreground hover:bg-surface/70"
                }`}
              >
                {/* Active indicator glow */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 opacity-10 rounded-lg"
                    style={{ background: z.accentColor }}
                    layoutId="zoneGlow"
                    transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                  />
                )}

                <div className="relative flex items-start gap-3">
                  <div
                    className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg transition-all duration-300 ${
                      isActive ? "text-white" : "text-muted-foreground"
                    }`}
                    style={isActive ? { background: z.accentColor } : { background: "transparent" }}
                  >
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.3em] text-accent mb-0.5">
                      {z.tag}
                    </div>
                    <div className="text-sm font-bold uppercase tracking-tight">{z.name}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{z.highlight}</div>
                  </div>
                </div>

                {/* Active bottom line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px]"
                  style={{ background: z.accentColor }}
                  initial={false}
                  animate={{ width: isActive ? "100%" : "0%" }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Active zone — 360 + details */}
        <div className="space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id + "-pano"}
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
            >
              <Panorama360
                src={active.pano}
                caption={active.name}
                className="aspect-[16/9] w-full"
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id + "-details"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="grid gap-5 border border-border/60 bg-surface/60 p-6 md:grid-cols-3 rounded-xl backdrop-blur-sm"
            >
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-2">
                  <span className="size-1 rounded-full bg-accent" />
                  Facilities
                </p>
                <ul className="space-y-2">
                  {active.facilities.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      className="flex items-start gap-2 text-sm text-foreground/90"
                    >
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" />
                      {f}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-2">
                  <span className="size-1 rounded-full bg-accent" />
                  Equipment
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.equipment.map((e, i) => (
                    <motion.span
                      key={e}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      className="border border-border/70 bg-surface-2 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] rounded-md text-foreground/80"
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="md:border-l md:border-border/60 md:pl-5">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-2">
                  <span className="size-1 rounded-full bg-accent" />
                  Zone Coach
                </p>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-base font-extrabold uppercase tracking-tight mb-1">{active.trainer.name}</div>
                  <div className="text-xs text-muted-foreground mb-4">{active.trainer.specialty}</div>
                  <div className="flex gap-2">
                    <Link
                      to="/trainers/$id"
                      params={{ id: active.trainer.id }}
                      className="border border-border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] transition-colors hover:border-accent hover:text-accent rounded"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/consultation"
                      className="border border-accent bg-accent/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-accent transition-colors hover:bg-accent hover:text-black rounded"
                    >
                      Book →
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
