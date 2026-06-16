import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";

export const Route = createFileRoute("/tools/diet-plan")({
  head: () => ({
    meta: [
      { title: "Free Indian Diet Plan Generator — ELITEFIT Chennai" },
      {
        name: "description",
        content:
          "Personalised veg & non-veg Indian diet plans for fat loss, maintenance and muscle gain. Free generator by ELITEFIT Chennai.",
      },
      { property: "og:title", content: "Free Indian Diet Plan · ELITEFIT Chennai" },
      { property: "og:description", content: "Custom South-Indian macro plan in 60 seconds." },
    ],
  }),
  component: DietPlanTool,
});

type Diet = "veg" | "nonveg" | "vegan";
type Goal = "cut" | "maintain" | "bulk";

const meals = {
  veg: {
    breakfast: [
      "2 idli + sambar + 30g peanut chutney",
      "Oats upma + boiled egg whites (or paneer 50g)",
      "3 dosa + tomato chutney + 200ml soy milk",
    ],
    lunch: [
      "1 cup brown rice + dal + bhindi sabzi + curd",
      "2 phulka + rajma + cucumber salad",
      "Quinoa khichdi + paneer bhurji + raita",
    ],
    snack: ["Sprouts chaat + green tea", "Roasted chana 30g + fruit", "Greek yogurt + almonds 15g"],
    dinner: [
      "2 phulka + palak paneer + salad",
      "Vegetable soup + paneer tikka 150g",
      "Millet roti + chana masala + curd",
    ],
  },
  nonveg: {
    breakfast: [
      "3 egg whites + 1 whole + 2 brown bread",
      "Chicken keema + 2 phulka",
      "Oats + whey scoop + banana",
    ],
    lunch: [
      "1 cup rice + chicken curry 150g + salad",
      "2 roti + grilled fish 150g + dal + raita",
      "Brown rice + egg curry (3 eggs) + sabzi",
    ],
    snack: ["Boiled eggs 2 + black coffee", "Chicken sandwich (whole wheat)", "Tuna salad cup"],
    dinner: [
      "Grilled chicken 200g + sweet potato 150g + salad",
      "Fish curry + 1 cup rice + sabzi",
      "Egg bhurji 4 + 2 phulka + raita",
    ],
  },
  vegan: {
    breakfast: [
      "Tofu scramble + 2 brown bread + soy milk",
      "Oats + chia + banana + peanut butter",
      "Besan chilla + green chutney",
    ],
    lunch: [
      "Quinoa + dal + sabzi + soy chunks 80g",
      "Brown rice + chana masala + salad",
      "Millet bowl + tofu stir-fry",
    ],
    snack: ["Sprouts chaat + fruit", "Roasted chana + dates", "Peanut butter toast + soy milk"],
    dinner: [
      "Tofu tikka + roti + salad",
      "Vegan dal khichdi + papad + salad",
      "Soya chunks curry + millet roti",
    ],
  },
};

function DietPlanTool() {
  const [diet, setDiet] = useState<Diet>("veg");
  const [goal, setGoal] = useState<Goal>("cut");
  const [weight, setWeight] = useState(70);
  const [intolerance, setIntolerance] = useState({ dairy: false, gluten: false, nuts: false });
  const [generated, setGenerated] = useState(false);

  const plan = useMemo(() => {
    const m = meals[diet];
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    return days.map((d, i) => ({
      day: d,
      breakfast: m.breakfast[i % m.breakfast.length],
      lunch: m.lunch[i % m.lunch.length],
      snack: m.snack[i % m.snack.length],
      dinner: m.dinner[i % m.dinner.length],
    }));
  }, [diet]);

  const macros = useMemo(() => {
    const baseCal = goal === "cut" ? weight * 28 : goal === "bulk" ? weight * 40 : weight * 33;
    const protein = Math.round(weight * (goal === "cut" ? 2.2 : 2));
    const fat = Math.round((baseCal * 0.25) / 9);
    const carbs = Math.round((baseCal - protein * 4 - fat * 9) / 4);
    return { cal: Math.round(baseCal), protein, fat, carbs };
  }, [goal, weight]);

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
          <span className="text-gradient-brand italic">Indian Diet Plan.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A 7-day customised veg / non-veg / vegan template with Chennai-friendly ingredients.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Pick
            label="Diet"
            options={["veg", "nonveg", "vegan"]}
            value={diet}
            onChange={(v) => setDiet(v as Diet)}
          />
          <Pick
            label="Goal"
            options={["cut", "maintain", "bulk"]}
            value={goal}
            onChange={(v) => setGoal(v as Goal)}
          />
          <div className="border border-border bg-surface/30 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Weight (kg)
            </p>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="mt-2 w-full border-b border-border bg-transparent py-2 text-2xl font-extrabold focus:border-accent focus:outline-none"
            />
          </div>
          <div className="border border-border bg-surface/30 p-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Avoid
            </p>
            <div className="space-y-2 text-sm">
              {(["dairy", "gluten", "nuts"] as const).map((k) => (
                <label key={k} className="flex items-center gap-2 capitalize">
                  <input
                    type="checkbox"
                    checked={intolerance[k]}
                    onChange={(e) => setIntolerance((p) => ({ ...p, [k]: e.target.checked }))}
                    className="accent-[color:var(--accent)]"
                  />
                  {k}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => {
              setGenerated(true);
              toast.success("Plan generated", {
                description: "Scroll down for your 7-day template.",
              });
            }}
            className="bg-primary px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90"
          >
            Generate Plan
          </button>
          <Link
            to="/consultation"
            className="border border-foreground/20 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
          >
            Want a custom plan? →
          </Link>
        </div>

        {generated && (
          <div className="mt-12 animate-[fade-in_.4s_var(--ease-out-expo)_both]">
            <div className="glass-card hairline mb-8 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Daily Macros
              </p>
              <div className="mt-3 grid grid-cols-4 gap-6">
                <Block label="Calories" value={`${macros.cal}`} unit="kcal" />
                <Block label="Protein" value={`${macros.protein}`} unit="g" />
                <Block label="Carbs" value={`${macros.carbs}`} unit="g" />
                <Block label="Fat" value={`${macros.fat}`} unit="g" />
              </div>
            </div>

            <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {plan.map((d) => (
                <article key={d.day} className="bg-background p-6">
                  <h3 className="mb-4 text-lg font-extrabold uppercase">{d.day}</h3>
                  <Meal label="Breakfast" text={d.breakfast} />
                  <Meal label="Lunch" text={d.lunch} />
                  <Meal label="Snack" text={d.snack} />
                  <Meal label="Dinner" text={d.dinner} />
                </article>
              ))}
            </div>

            {Object.values(intolerance).some(Boolean) && (
              <p className="mt-4 text-xs text-muted-foreground">
                Note: Swap items containing{" "}
                {Object.entries(intolerance)
                  .filter(([, v]) => v)
                  .map(([k]) => k)
                  .join(", ")}{" "}
                with the alternatives our coach recommends in your consultation.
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

function Block({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold tracking-tight">
        {value}
        <span className="text-sm font-normal text-muted-foreground"> {unit}</span>
      </p>
    </div>
  );
}

function Meal({ label, text }: { label: string; text: string }) {
  return (
    <div className="mb-3 border-l-2 border-accent/40 pl-3">
      <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent">{label}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
