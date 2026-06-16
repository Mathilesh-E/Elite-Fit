import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SplitText } from "@/components/site/SplitText";

export const Route = createFileRoute("/tools/recommend")({
  head: () => ({
    meta: [
      { title: "Workout Recommendation Engine — ELITEFIT" },
      {
        name: "description",
        content:
          "Get a weekly workout plan engineered to your goal, experience and schedule. Chennai's smartest training recommender.",
      },
    ],
  }),
  component: RecommendPage,
});

type Goal = "Weight Loss" | "Muscle Gain" | "Strength" | "Endurance";
type Exp = "Beginner" | "Intermediate" | "Advanced";

const SPLITS: Record<Goal, Record<number, string[]>> = {
  "Weight Loss": {
    3: ["Full Body HIIT", "Cardio + Core", "Strength Circuit"],
    4: ["Upper HIIT", "Lower HIIT", "Cardio", "Conditioning"],
    5: ["Push", "Pull", "HIIT", "Legs", "Cardio + Core"],
    6: ["Push", "Pull", "Legs", "HIIT", "Cardio", "Mobility"],
  },
  "Muscle Gain": {
    3: ["Full Body A", "Full Body B", "Full Body C"],
    4: ["Upper", "Lower", "Push", "Pull"],
    5: ["Push", "Pull", "Legs", "Upper", "Lower"],
    6: ["Push", "Pull", "Legs", "Push", "Pull", "Legs"],
  },
  Strength: {
    3: ["Squat Focus", "Bench Focus", "Deadlift Focus"],
    4: ["Squat", "Bench", "Deadlift", "Accessory"],
    5: ["Squat", "Bench", "Deadlift", "OHP", "Accessory"],
    6: ["Squat", "Bench", "Deadlift", "OHP", "Accessory", "Mobility"],
  },
  Endurance: {
    3: ["Long Run", "Tempo Intervals", "Strength Base"],
    4: ["Long Run", "Tempo", "Strength", "Cross Train"],
    5: ["Long Run", "Tempo", "Intervals", "Strength", "Recovery Spin"],
    6: ["Long Run", "Tempo", "Intervals", "Strength", "Spin", "Yoga"],
  },
};

const EXERCISES: Record<string, string[]> = {
  Push: [
    "Bench Press 4×6",
    "Incline DB Press 3×10",
    "OHP 3×8",
    "Cable Fly 3×12",
    "Triceps Pushdown 3×12",
  ],
  Pull: ["Deadlift 4×5", "Pull-ups 4×8", "Barbell Row 3×8", "Face Pulls 3×15", "Biceps Curl 3×12"],
  Legs: ["Back Squat 5×5", "RDL 4×8", "Leg Press 3×12", "Walking Lunge 3×10", "Calf Raise 4×15"],
  HIIT: [
    "Assault Bike 8×30s",
    "KB Swings 5×20",
    "Burpees 4×15",
    "Box Jumps 4×10",
    "Sled Push 6×20m",
  ],
  Cardio: ["Z2 Run 35min", "Row 20min steady", "Stair Climber 15min"],
  "Cardio + Core": ["Run 25min", "Plank 4×60s", "Hanging Leg Raise 3×12", "Russian Twist 3×20"],
  "Full Body HIIT": ["KB Complex 5×", "Thrusters 4×10", "Burpees 4×12", "Row 5×500m"],
  "Full Body A": ["Squat 4×6", "Bench 4×8", "Row 4×8", "Plank 3×60s"],
  "Full Body B": ["Deadlift 4×5", "OHP 4×6", "Pull-ups 4×8", "Carry 3×40m"],
  "Full Body C": ["Front Squat 4×6", "Incline Bench 4×8", "Chin-ups 4×8", "Hollow 3×45s"],
  Upper: ["Bench 4×6", "Row 4×8", "OHP 3×8", "Pull-ups 3×10", "Curls 3×12"],
  Lower: ["Squat 5×5", "RDL 4×8", "Lunge 3×10", "Calf Raise 4×15"],
  "Squat Focus": ["Back Squat 5×3", "Pause Squat 3×3", "Front Squat 3×5"],
  "Bench Focus": ["Bench 5×3", "Pause Bench 3×3", "Close Grip 3×6"],
  "Deadlift Focus": ["Deadlift 5×2", "Deficit DL 3×3", "Block Pull 3×3"],
  Accessory: ["Hip Thrust 4×8", "DB Row 4×10", "Triceps 3×12", "Curl 3×12"],
  OHP: ["OHP 5×3", "Push Press 3×5", "Lateral Raise 4×12"],
  Mobility: ["CARs 10min", "Couch Stretch 2×60s", "T-spine 3×10", "Hip 90/90 2×60s"],
  "Long Run": ["Z2 Easy 60–75min"],
  "Tempo Intervals": ["3km warm + 5×1km @ tempo + 1km cool"],
  Tempo: ["20min @ threshold"],
  Intervals: ["6×800m @ 5k pace, 90s rest"],
  "Strength Base": ["Squat 3×5", "RDL 3×8", "Plank 3×60s"],
  Strength: ["Squat 3×5", "Bench 3×5", "Row 3×8"],
  "Cross Train": ["Swim 40min OR Cycle 50min"],
  "Recovery Spin": ["Easy spin 40min"],
  "Strength Circuit": ["Goblet Squat 3×12", "Push-up 3×15", "Row 3×12", "KB Swing 3×20"],
  "Upper HIIT": ["Push-up + Row 5 rounds", "Burpees 4×10"],
  "Lower HIIT": ["Lunge + Jump Squat 5 rounds", "KB Swing 4×20"],
  Conditioning: ["Sled Push 6×20m", "Row 5×500m", "Carry 4×40m"],
  Spin: ["Spin class 45min"],
  Yoga: ["Vinyasa 60min"],
};

const CALORIE_PER_SESSION: Record<Goal, number> = {
  "Weight Loss": 620,
  "Muscle Gain": 480,
  Strength: 420,
  Endurance: 700,
};

function RecommendPage() {
  const [goal, setGoal] = useState<Goal>("Weight Loss");
  const [exp, setExp] = useState<Exp>("Intermediate");
  const [days, setDays] = useState<3 | 4 | 5 | 6>(4);
  const [time, setTime] = useState(60);
  const [open, setOpen] = useState<number | null>(0);

  const plan = useMemo(() => SPLITS[goal][days], [goal, days]);
  const totalCals = CALORIE_PER_SESSION[goal] * days * (time / 60);

  return (
    <main className="min-h-screen bg-background pt-24 text-foreground">
      <Nav />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          TOOL // Recommender
        </p>
        <SplitText
          as="h1"
          mode="word"
          text="Build your perfect week."
          className="text-balance text-5xl font-extrabold uppercase tracking-tighter md:text-7xl"
        />
        <p className="mt-4 max-w-xl text-muted-foreground">
          Tuned by goal, experience and schedule. Generate instantly — no signup.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[360px_1fr]">
          {/* Inputs */}
          <div className="space-y-5 border border-border bg-surface p-6">
            <Group label="Goal">
              {(["Weight Loss", "Muscle Gain", "Strength", "Endurance"] as Goal[]).map((g) => (
                <Pill key={g} on={goal === g} onClick={() => setGoal(g)}>
                  {g}
                </Pill>
              ))}
            </Group>
            <Group label="Experience">
              {(["Beginner", "Intermediate", "Advanced"] as Exp[]).map((e) => (
                <Pill key={e} on={exp === e} onClick={() => setExp(e)}>
                  {e}
                </Pill>
              ))}
            </Group>
            <Group label="Days / week">
              {([3, 4, 5, 6] as const).map((d) => (
                <Pill key={d} on={days === d} onClick={() => setDays(d)}>
                  {d}
                </Pill>
              ))}
            </Group>
            <div>
              <label className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Session length
                <span className="font-mono text-accent">{time} min</span>
              </label>
              <input
                type="range"
                min={30}
                max={120}
                step={5}
                value={time}
                onChange={(e) => setTime(Number(e.target.value))}
                className="mt-2 w-full accent-accent"
              />
            </div>

            <div className="border-t border-border pt-4">
              <Stat
                label="Weekly burn"
                value={`${Math.round(totalCals).toLocaleString("en-IN")} kcal`}
              />
              <Stat label="Sessions" value={`${days} × ${time}m`} />
              <Stat label="Level" value={exp} />
            </div>
          </div>

          {/* Plan output */}
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              Weekly roadmap
            </p>
            {plan.map((session, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={`${goal}-${days}-${i}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="overflow-hidden border border-border bg-surface"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid size-10 place-items-center border border-accent font-mono text-xs text-accent">
                        D{i + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold uppercase tracking-tight">{session}</div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          ~{Math.round(CALORIE_PER_SESSION[goal] * (time / 60))} kcal · {time}min
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-accent transition-transform ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                      >
                        <div className="border-t border-border px-5 py-4">
                          <ul className="grid gap-2 md:grid-cols-2">
                            {(EXERCISES[session] ?? ["Coach-led custom session"]).map((ex) => (
                              <li
                                key={ex}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <span className="size-1 rounded-full bg-accent" />
                                {ex}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/consultation"
                className="bg-primary px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground shadow-glow-primary"
              >
                Get coached
              </Link>
              <Link
                to="/tools/membership-card"
                className="border border-foreground/30 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
              >
                Generate Membership Card →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
function Pill({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`border px-3 py-2 text-[11px] uppercase tracking-[0.2em] transition-all ${
        on
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-surface-2 text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
      <span className="font-mono text-accent">{value}</span>
    </div>
  );
}
