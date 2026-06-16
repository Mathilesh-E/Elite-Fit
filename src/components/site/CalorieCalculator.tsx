import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SplitText } from "./SplitText";

// MET values for common workout types
const MET: Record<string, number> = {
  Walking: 3.8,
  Running: 9.8,
  Cycling: 7.5,
  HIIT: 10.5,
  "Weight Training": 6.0,
  CrossFit: 12.0,
  Yoga: 3.0,
  Boxing: 9.5,
  Swimming: 8.0,
};

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  // Smooth count using framer-motion
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="font-mono text-4xl font-bold text-accent md:text-5xl"
    >
      {Math.round(value).toLocaleString("en-IN")}
      {suffix}
    </motion.span>
  );
}

export function CalorieCalculator() {
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(172);
  const [workout, setWorkout] = useState("HIIT");
  const [duration, setDuration] = useState(45);

  const { calories, fatGrams, weekly, intensity } = useMemo(() => {
    const met = MET[workout] ?? 6;
    // Calories = MET * 3.5 * kg / 200 * minutes
    const c = ((met * 3.5 * weight) / 200) * duration;
    const fat = (c * 0.3) / 9; // ~30% from fat, 9 kcal/g
    const week = c * 5;
    const i = Math.min(100, (met / 12) * 100);
    return { calories: c, fatGrams: fat, weekly: week, intensity: i };
  }, [weight, workout, duration]);

  return (
    <section id="calorie" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-12">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          SCN_09 // Burn Engine
        </p>
        <SplitText
          as="h2"
          mode="word"
          text="Calorie Burn Calculator."
          className="text-balance text-4xl font-extrabold uppercase tracking-tighter md:text-6xl"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-5 border border-border bg-surface p-8">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Age" v={age} set={setAge} min={14} max={80} suffix="yrs" />
            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Gender
              </label>
              <div className="mt-2 flex gap-2">
                {(["male", "female"] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGender(g)}
                    className={`flex-1 border px-3 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                      gender === g
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-surface-2 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Weight" v={weight} set={setWeight} min={35} max={180} suffix="kg" />
            <Field label="Height" v={height} set={setHeight} min={130} max={210} suffix="cm" />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Workout Type
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {Object.keys(MET).map((w) => (
                <button
                  key={w}
                  onClick={() => setWorkout(w)}
                  className={`border px-2 py-2 text-[10px] uppercase tracking-[0.18em] transition-all ${
                    workout === w
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-surface-2 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <Field label="Duration" v={duration} set={setDuration} min={10} max={180} suffix="min" />
        </div>

        {/* Outputs */}
        <div className="space-y-4">
          <Output label="Calories Burned" value={calories} suffix=" kcal" tone="accent" />
          <Output label="Estimated Fat Burn" value={fatGrams} suffix=" g" />
          <Output label="Weekly Projection (5×)" value={weekly} suffix=" kcal" />

          <div className="border border-border bg-surface p-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Intensity
              </span>
              <span className="font-mono text-xs text-accent">{Math.round(intensity)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-foreground"
                initial={{ width: 0 }}
                animate={{ width: `${intensity}%` }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  v,
  set,
  min,
  max,
  suffix,
}: {
  label: string;
  v: number;
  set: (n: number) => void;
  min: number;
  max: number;
  suffix: string;
}) {
  return (
    <div>
      <label className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
        <span className="font-mono text-accent">
          {v} {suffix}
        </span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={v}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-2 w-full accent-accent"
      />
    </div>
  );
}

function Output({
  label,
  value,
  suffix,
  tone,
}: {
  label: string;
  value: number;
  suffix?: string;
  tone?: "accent";
}) {
  return (
    <div
      className={`border bg-surface p-6 ${
        tone === "accent" ? "border-accent shadow-glow-accent" : "border-border"
      }`}
    >
      <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-2">
        <AnimatedNumber value={value} suffix={suffix} />
      </div>
    </div>
  );
}
