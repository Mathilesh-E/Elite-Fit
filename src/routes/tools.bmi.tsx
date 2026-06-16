import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";

export const Route = createFileRoute("/tools/bmi")({
  head: () => ({
    meta: [
      { title: "Free BMI & Body-Fat Calculator — ELITEFIT Chennai" },
      {
        name: "description",
        content:
          "Calculate your BMI, ideal weight range and body-fat estimate in 30 seconds. Free, no signup. By ELITEFIT Chennai.",
      },
      { property: "og:title", content: "Free BMI Calculator · ELITEFIT Chennai" },
      {
        property: "og:description",
        content: "BMI, body fat, ideal weight & target calories in 30 seconds.",
      },
    ],
  }),
  component: BmiTool,
});

type Sex = "male" | "female";

function BmiTool() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(75);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState<"cut" | "maintain" | "bulk">("maintain");

  const result = useMemo(() => {
    const h = height / 100;
    const bmi = weight / (h * h);
    const category =
      bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy" : bmi < 30 ? "Overweight" : "Obese";

    // Mifflin-St Jeor
    const bmr =
      sex === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const tdee = bmr * activity;

    // Deurenberg formula body fat estimate
    const bf = 1.2 * bmi + 0.23 * age - 10.8 * (sex === "male" ? 1 : 0) - 5.4;

    const idealMin = 18.5 * h * h;
    const idealMax = 24.9 * h * h;

    const calorieTarget = goal === "cut" ? tdee - 500 : goal === "bulk" ? tdee + 350 : tdee;
    const protein = Math.round(weight * (goal === "cut" ? 2.2 : 2));
    const fat = Math.round((calorieTarget * 0.25) / 9);
    const carbs = Math.round((calorieTarget - protein * 4 - fat * 9) / 4);

    return {
      bmi: bmi.toFixed(1),
      category,
      bf: Math.max(5, bf).toFixed(1),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      ideal: `${idealMin.toFixed(0)}–${idealMax.toFixed(0)} kg`,
      calorieTarget: Math.round(calorieTarget),
      protein,
      carbs,
      fat,
    };
  }, [sex, age, height, weight, activity, goal]);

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
          Free Tool
        </p>
        <h1 className="mt-2 text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
          BMI &<br />
          <span className="text-gradient-brand italic">Body-Fat Calculator.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Instant Indian-standard estimate of your BMI, body fat, BMR, TDEE and ideal calorie &
          macro split.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 border border-border bg-surface/30 p-8">
            <div className="grid grid-cols-2 gap-2 rounded-md border border-border p-1">
              {(["male", "female"] as Sex[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSex(s)}
                  className={`py-2 text-[10px] font-bold uppercase tracking-[0.25em] transition-colors ${
                    sex === s ? "bg-foreground text-background" : "text-muted-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <Slider label={`Age — ${age} yrs`} min={15} max={75} value={age} onChange={setAge} />
            <Slider
              label={`Height — ${height} cm`}
              min={140}
              max={210}
              value={height}
              onChange={setHeight}
            />
            <Slider
              label={`Weight — ${weight} kg`}
              min={35}
              max={160}
              value={weight}
              onChange={setWeight}
            />

            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Activity Level
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
                className="w-full border-b border-border bg-transparent py-3 text-sm focus:border-accent focus:outline-none"
              >
                <option value={1.2}>Sedentary · desk job</option>
                <option value={1.375}>Lightly active · 1–3 days/wk</option>
                <option value={1.55}>Moderate · 3–5 days/wk</option>
                <option value={1.725}>Very active · 6–7 days/wk</option>
                <option value={1.9}>Athlete · 2x daily</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Goal
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["cut", "maintain", "bulk"] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`border px-2 py-2 text-[10px] font-bold uppercase tracking-[0.25em] ${
                      goal === g
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card hairline p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Your Numbers
              </p>
              <div className="mt-4 grid grid-cols-2 gap-6">
                <Stat label="BMI" value={result.bmi} sub={result.category} />
                <Stat label="Body Fat" value={`${result.bf}%`} sub="Deurenberg est." />
                <Stat label="BMR" value={`${result.bmr} kcal`} sub="At rest" />
                <Stat label="TDEE" value={`${result.tdee} kcal`} sub="Daily burn" />
                <Stat label="Ideal Weight" value={result.ideal} sub="Healthy BMI range" />
                <Stat
                  label="Target Calories"
                  value={`${result.calorieTarget} kcal`}
                  sub={`To ${goal}`}
                />
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  Daily Macros
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <Macro label="Protein" value={`${result.protein}g`} color="bg-primary" />
                  <Macro label="Carbs" value={`${result.carbs}g`} color="bg-accent" />
                  <Macro label="Fat" value={`${result.fat}g`} color="bg-indigo" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/tools/diet-plan"
                className="border border-border bg-surface/30 p-5 hover:bg-surface"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">Next</p>
                <p className="mt-2 text-lg font-extrabold uppercase">Free Diet Plan →</p>
              </Link>
              <Link
                to="/tools/workout-plan"
                className="border border-border bg-surface/30 p-5 hover:bg-surface"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">Next</p>
                <p className="mt-2 text-lg font-extrabold uppercase">Free Workout Plan →</p>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              * Estimates. For an accurate scan, book a free InBody at any Chennai branch.
            </p>
          </div>
        </div>
      </section>
      <Footer />
      <AIConcierge />
    </main>
  );
}

function Slider({
  label,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[color:var(--accent)]"
      />
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function Macro({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="border border-border bg-background p-3">
      <div className={`mx-auto mb-2 h-1 w-8 ${color}`} />
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-lg font-extrabold">{value}</p>
    </div>
  );
}
