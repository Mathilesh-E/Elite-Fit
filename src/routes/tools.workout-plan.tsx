import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";

export const Route = createFileRoute("/tools/workout-plan")({
  head: () => ({
    meta: [
      { title: "Free Workout Plan Generator — ELITEFIT Chennai" },
      {
        name: "description",
        content:
          "Generate a personalised 3 or 5-day workout plan in 30 seconds. Fat loss, muscle gain, performance. Free.",
      },
      { property: "og:title", content: "Free Workout Plan · ELITEFIT Chennai" },
      {
        property: "og:description",
        content: "PPL, Upper-Lower, Full-Body splits engineered to your goal.",
      },
    ],
  }),
  component: WorkoutPlanTool,
});

type Goal = "fatloss" | "muscle" | "performance";
type Split = 3 | 5;

const day = (focus: string, exercises: { name: string; sets: string }[]) => ({ focus, exercises });

const templates: Record<Goal, Record<Split, ReturnType<typeof day>[]>> = {
  fatloss: {
    3: [
      day("Full Body A", [
        { name: "Goblet Squat", sets: "4 × 12" },
        { name: "DB Bench Press", sets: "4 × 10" },
        { name: "Lat Pulldown", sets: "4 × 12" },
        { name: "Plank", sets: "3 × 60s" },
        { name: "Assault Bike Intervals", sets: "10 × 30s/30s" },
      ]),
      day("Full Body B", [
        { name: "Romanian Deadlift", sets: "4 × 10" },
        { name: "DB Shoulder Press", sets: "4 × 10" },
        { name: "Seated Cable Row", sets: "4 × 12" },
        { name: "Hanging Knee Raise", sets: "3 × 12" },
        { name: "Treadmill HIIT", sets: "8 × 1 min" },
      ]),
      day("Conditioning", [
        { name: "Boxing Bag Circuit", sets: "5 × 3 min" },
        { name: "KB Swings", sets: "5 × 20" },
        { name: "Battle Ropes", sets: "5 × 30s" },
        { name: "Sled Push", sets: "5 × 20m" },
      ]),
    ],
    5: [
      day("Push", [
        { name: "Incline Bench Press", sets: "4 × 8" },
        { name: "DB Shoulder Press", sets: "4 × 10" },
        { name: "Cable Fly", sets: "3 × 12" },
        { name: "Triceps Pushdown", sets: "3 × 12" },
      ]),
      day("Pull", [
        { name: "Pull-ups", sets: "4 × 8" },
        { name: "Bent-Over Row", sets: "4 × 8" },
        { name: "Face Pulls", sets: "3 × 15" },
        { name: "Hammer Curl", sets: "3 × 12" },
      ]),
      day("Legs", [
        { name: "Back Squat", sets: "5 × 6" },
        { name: "Romanian Deadlift", sets: "4 × 8" },
        { name: "Walking Lunges", sets: "3 × 20" },
        { name: "Calf Raise", sets: "4 × 15" },
      ]),
      day("HIIT + Core", [
        { name: "Assault Bike", sets: "10 × 30s/30s" },
        { name: "Hanging Knee Raise", sets: "4 × 12" },
        { name: "Cable Crunch", sets: "4 × 15" },
      ]),
      day("Full Body Conditioning", [
        { name: "KB Complex", sets: "5 rounds" },
        { name: "Boxing", sets: "6 × 3 min" },
        { name: "Sled Push", sets: "6 × 20m" },
      ]),
    ],
  },
  muscle: {
    3: [
      day("Push", [
        { name: "Bench Press", sets: "4 × 8" },
        { name: "Incline DB Press", sets: "3 × 10" },
        { name: "Lateral Raise", sets: "4 × 12" },
        { name: "Triceps Dip", sets: "3 × 10" },
      ]),
      day("Pull", [
        { name: "Deadlift", sets: "4 × 6" },
        { name: "Pull-ups", sets: "4 × AMRAP" },
        { name: "Seated Row", sets: "3 × 10" },
        { name: "Barbell Curl", sets: "4 × 10" },
      ]),
      day("Legs", [
        { name: "Squat", sets: "5 × 6" },
        { name: "Romanian Deadlift", sets: "4 × 8" },
        { name: "Leg Press", sets: "3 × 12" },
        { name: "Calf Raise", sets: "4 × 15" },
      ]),
    ],
    5: [
      day("Chest + Triceps", [
        { name: "Bench Press", sets: "5 × 5" },
        { name: "Incline DB Press", sets: "4 × 10" },
        { name: "Cable Fly", sets: "3 × 12" },
        { name: "Skull Crusher", sets: "4 × 10" },
        { name: "Triceps Pushdown", sets: "3 × 12" },
      ]),
      day("Back + Biceps", [
        { name: "Deadlift", sets: "5 × 5" },
        { name: "Pull-ups", sets: "4 × 8" },
        { name: "Barbell Row", sets: "4 × 8" },
        { name: "Hammer Curl", sets: "3 × 10" },
        { name: "Preacher Curl", sets: "3 × 10" },
      ]),
      day("Quads", [
        { name: "Back Squat", sets: "5 × 5" },
        { name: "Front Squat", sets: "4 × 8" },
        { name: "Leg Press", sets: "4 × 10" },
        { name: "Leg Extension", sets: "3 × 15" },
      ]),
      day("Shoulders", [
        { name: "Overhead Press", sets: "5 × 5" },
        { name: "Arnold Press", sets: "4 × 8" },
        { name: "Lateral Raise", sets: "5 × 12" },
        { name: "Face Pulls", sets: "4 × 15" },
      ]),
      day("Posterior Chain", [
        { name: "Romanian Deadlift", sets: "5 × 6" },
        { name: "Good Mornings", sets: "4 × 8" },
        { name: "Hamstring Curl", sets: "4 × 10" },
        { name: "Calf Raise", sets: "5 × 15" },
      ]),
    ],
  },
  performance: {
    3: [
      day("Power", [
        { name: "Hang Clean", sets: "5 × 3" },
        { name: "Box Jumps", sets: "5 × 5" },
        { name: "Trap Bar Deadlift", sets: "4 × 5" },
      ]),
      day("Speed", [
        { name: "30m Sprints", sets: "8 × 30m" },
        { name: "Bounds", sets: "4 × 20m" },
        { name: "Med Ball Throw", sets: "5 × 5" },
      ]),
      day("Conditioning", [
        { name: "Yo-Yo IR1", sets: "20 min" },
        { name: "Sled Pull", sets: "6 × 30m" },
        { name: "Mobility Flow", sets: "15 min" },
      ]),
    ],
    5: [
      day("Strength", [
        { name: "Back Squat", sets: "5 × 5" },
        { name: "Bench Press", sets: "5 × 5" },
        { name: "Bent Row", sets: "4 × 6" },
      ]),
      day("Power", [
        { name: "Hang Clean", sets: "5 × 3" },
        { name: "Push Press", sets: "5 × 3" },
        { name: "Med Ball Slam", sets: "5 × 5" },
      ]),
      day("Speed + Agility", [
        { name: "30m Sprint", sets: "8 × 30m" },
        { name: "Cone Drill", sets: "6 sets" },
        { name: "Ladder Drill", sets: "5 sets" },
      ]),
      day("Hypertrophy Accessory", [
        { name: "Lunges", sets: "4 × 12" },
        { name: "Pull-ups", sets: "4 × 8" },
        { name: "DB Press", sets: "4 × 10" },
      ]),
      day("Recovery + Engine", [
        { name: "Zone 2 Cardio", sets: "45 min" },
        { name: "Mobility Flow", sets: "20 min" },
        { name: "Breathwork", sets: "10 min" },
      ]),
    ],
  },
};

function WorkoutPlanTool() {
  const [goal, setGoal] = useState<Goal>("muscle");
  const [split, setSplit] = useState<Split>(3);
  const [equip, setEquip] = useState<"full" | "minimal" | "home">("full");
  const [generated, setGenerated] = useState(false);

  const plan = useMemo(() => templates[goal][split], [goal, split]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link
          to="/"
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent hover:underline"
        >
          ← Home
        </Link>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          Free · Sample Plan
        </p>
        <h1 className="mt-2 text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
          Get Your
          <br />
          <span className="text-gradient-brand italic">Workout Plan.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Pick a goal and a split. We'll generate a science-backed weekly template — used in our
          Chennai studios.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <Pick
            label="Goal"
            options={["fatloss", "muscle", "performance"]}
            value={goal}
            onChange={(v) => setGoal(v as Goal)}
          />
          <Pick
            label="Days / Week"
            options={["3", "5"]}
            value={String(split)}
            onChange={(v) => setSplit(Number(v) as Split)}
          />
          <Pick
            label="Equipment"
            options={["full", "minimal", "home"]}
            value={equip}
            onChange={(v) => setEquip(v as typeof equip)}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => {
              setGenerated(true);
              toast.success("Workout plan generated", {
                description: `${split}-day · ${goal} · ${equip}`,
              });
            }}
            className="bg-primary px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90"
          >
            Generate Plan
          </button>
          <Link
            to="/tools/diet-plan"
            className="border border-foreground/20 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
          >
            Pair with diet plan →
          </Link>
          <Link
            to="/consultation"
            className="border border-foreground/20 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
          >
            Custom plan from a coach →
          </Link>
        </div>

        {generated && (
          <div className="mt-12 animate-[fade-in_.4s_var(--ease-out-expo)_both]">
            <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {plan.map((d, i) => (
                <article key={i} className="bg-background p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    Day {i + 1}
                  </p>
                  <h3 className="mt-1 mb-4 text-xl font-extrabold uppercase">{d.focus}</h3>
                  <ul className="space-y-3 text-sm">
                    {d.exercises.map((e) => (
                      <li
                        key={e.name}
                        className="flex items-baseline justify-between border-b border-border pb-2"
                      >
                        <span>{e.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">{e.sets}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {equip !== "full" && (
              <p className="mt-4 text-xs text-muted-foreground">
                For {equip} setups: swap barbell movements with dumbbell or band variations — our
                coach will customise this in your consultation.
              </p>
            )}
          </div>
        )}
      </section>
      <Footer />
      <AIConcierge />
    </main>
  );
}

function Pick({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="border border-border bg-surface/30 p-5">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <div className="grid grid-cols-3 gap-1">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`py-2 text-[10px] font-bold uppercase tracking-[0.2em] capitalize ${
              value === o
                ? "bg-accent text-accent-foreground"
                : "border border-border text-muted-foreground"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
