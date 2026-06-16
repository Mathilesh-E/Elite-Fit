import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, Send, Sparkles, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Msg = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
  suggestions?: string[];
};

const quickPrompts = [
  "Pricing in ₹",
  "Nearest branch",
  "Free workout plan",
  "Free diet plan",
  "Book consultation",
];

// ---------- Intent matching ---------------------------------------------------
type Intent = {
  id: string;
  keywords: RegExp;
  reply: () => { text: string; links?: { label: string; href: string }[]; suggestions?: string[] };
};

const intents: Intent[] = [
  {
    id: "black",
    keywords: /(black|vip|luxury|elite tier|top tier|summit|concierge tier)/i,
    reply: () => ({
      text: "**Black — ₹3,499/mo** (our top tier)\nUnlimited PT + classes · private locker · concierge · monthly cryo, sauna & DEXA · priority booking across all 6 branches.",
      links: [{ label: "Apply for Black →", href: "/consultation#black" }],
      suggestions: ["Compare with Elite", "What's included?", "Book a tour"],
    }),
  },
  {
    id: "pricing",
    keywords: /(price|cost|plan|membership|fee|how much|inr|rupees|₹|rate|charge|discount|offer)/i,
    reply: () => ({
      text: "**Chennai pricing** (per month, GST extra):\n• Starter — ₹1,099\n• Pro — ₹1,899 (most picked)\n• Elite — ₹2,799\n• Black — ₹3,499\n\nLonger term saves more: **3M −10% · 6M −18% · 12M −30%**. Avg Chennai premium gym is ₹3,200/mo — Pro saves you ₹1,300 every month.",
      links: [
        { label: "Open pricing →", href: "/#pricing" },
        { label: "Book free visit →", href: "/consultation" },
      ],
      suggestions: ["What's in Pro?", "12-month price", "Compare plans"],
    }),
  },
  {
    id: "trial",
    keywords: /(trial|free|visit|tour|demo|day pass|first time)/i,
    reply: () => ({
      text: "First visit is **on the house** — InBody scan, branch tour & personal consultation. Concierge confirms your slot within 24 hours.",
      links: [{ label: "Book free visit →", href: "/consultation" }],
      suggestions: ["What should I bring?", "Pricing in ₹", "Nearest branch"],
    }),
  },
  {
    id: "bmi",
    keywords: /(bmi|body fat|calculator|tdee|bmr|fat percent|composition)/i,
    reply: () => ({
      text: "Free **BMI + body-fat + BMR/TDEE** calculator, calibrated to Indian body-composition norms. 30 seconds.",
      links: [{ label: "Open BMI tool →", href: "/tools/bmi" }],
      suggestions: ["Free diet plan", "Free workout plan", "Book trainer"],
    }),
  },
  {
    id: "diet",
    keywords: /(diet|meal|nutrition|food|veg|non.?veg|vegan|protein|macro|recipe)/i,
    reply: () => ({
      text: "Free **7-day Indian meal plan** — Veg / Non-Veg / Vegan — auto-balanced to your weight, goal and macros. South-Indian friendly.",
      links: [{ label: "Get free diet plan →", href: "/tools/diet-plan" }],
      suggestions: ["Free workout plan", "BMI calculator", "PCOS programming"],
    }),
  },
  {
    id: "workout",
    keywords: /(workout|routine|split|gym plan|exercise|ppl|push pull|upper lower|fullbody)/i,
    reply: () => ({
      text: "Pick a goal + 3 or 5 day split — we generate a **science-backed plan** (PPL, Upper/Lower or Full Body) instantly.",
      links: [{ label: "Get free workout plan →", href: "/tools/workout-plan" }],
      suggestions: ["Hypertrophy plan", "Fat loss plan", "BMI calculator"],
    }),
  },
  {
    id: "hypertrophy",
    keywords: /(hypertrophy|muscle|mass|bulk|size|gain weight)/i,
    reply: () => ({
      text: "**Hypertrophy Protocol** — 12 weeks · 4 sessions/wk · +3–6 kg lean mass. ₹6,999/mo.",
      links: [{ label: "View Hypertrophy →", href: "/programs/hypertrophy-protocol" }],
      suggestions: ["Diet for bulking", "Pricing", "Book consult"],
    }),
  },
  {
    id: "powerlift",
    keywords: /(powerlift|squat|bench|deadlift|meet|raw|1rm)/i,
    reply: () => ({
      text: "**Powerlifting Path** — 16-week meet prep. Squat, bench, deadlift peaked under a national-level coach.",
      links: [{ label: "View Powerlifting →", href: "/programs/powerlifting-path" }],
      suggestions: ["Strength trainer", "Pricing", "Velachery branch"],
    }),
  },
  {
    id: "fatloss",
    keywords: /(fat loss|weight loss|cut|lose weight|slim|tone|belly)/i,
    reply: () => ({
      text: "**Fat Loss Engineered** — 8 weeks · 4–8 kg fat loss · no crash diet · South Indian meal plan included.",
      links: [
        { label: "View Fat Loss →", href: "/programs/fat-loss-engineered" },
        { label: "Free diet plan →", href: "/tools/diet-plan" },
      ],
      suggestions: ["Workout plan", "BMI calculator", "Women's program"],
    }),
  },
  {
    id: "women",
    keywords: /(women|female|pcos|ladies|girl)/i,
    reply: () => ({
      text: "**Women's Strong** — female-only pod with PCOS-friendly programming, female head coach, women-only studio hours.",
      links: [{ label: "View Women's Strong →", href: "/programs/womens-strong" }],
      suggestions: ["Diet for PCOS", "Pricing", "Trainer info"],
    }),
  },
  {
    id: "crossfit",
    keywords: /(crossfit|wod|open|metcon|hiit class)/i,
    reply: () => ({
      text: "**CrossFit Open Prep** — gymnastics + barbell cycling + engine work to qualify for Quarterfinals.",
      links: [{ label: "View CrossFit Prep →", href: "/programs/crossfit-open-prep" }],
      suggestions: ["Class schedule", "Trainer info", "Pricing"],
    }),
  },
  {
    id: "corporate",
    keywords: /(corporate|office|it|tcs|infosys|wfh|desk|company|gst invoice)/i,
    reply: () => ({
      text: "**Corporate Reset** — 6 weeks · lunch-hour HIIT · posture clinic · corporate billing. Built for Chennai IT teams.",
      links: [
        { label: "View Corporate Reset →", href: "/programs/corporate-reset" },
        { label: "Contact concierge →", href: "/contact" },
      ],
      suggestions: ["OMR branch", "GST invoice", "Group pricing"],
    }),
  },
  {
    id: "programs",
    keywords: /(program|protocol|recomp|recovery|mobility|all plans|courses)/i,
    reply: () => ({
      text: "**9 engineered protocols** — Hypertrophy · Powerlifting · Athletic Performance · Fat Loss · CrossFit Prep · Recomposition · Women's Strong · Recovery & Mobility · Corporate Reset.",
      links: [{ label: "Browse all protocols →", href: "/#programs" }],
      suggestions: ["Fat loss", "Hypertrophy", "Women's Strong"],
    }),
  },
  {
    id: "classes",
    keywords: /(class|boxing|yoga|cardio|spin|zumba|pilates|cryo|sauna|mma|kickbox)/i,
    reply: () => ({
      text: "**300+ weekly classes** across 7 zones — HIIT, boxing, yoga, mobility, pilates, conditioning, cryo & steam.",
      links: [{ label: "View facilities →", href: "/#facilities" }],
      suggestions: ["Yoga timings", "Boxing coach", "Class pricing"],
    }),
  },
  {
    id: "trainers",
    keywords: /(trainer|coach|pt|personal|praveen|priya|navin|suresh|kavya|divya|instructor)/i,
    reply: () => ({
      text: "Six lead coaches:\n• **Praveen** — Head of Strength (₹999/session)\n• **Priya** — Wellness Director (₹799/session)\n• **Navin** — Combat & HIIT Coach (₹899/session)\n• **Suresh** — CrossFit Box Lead (₹899/session)\n• **Kavya** — Women's Strong Lead (₹849/session)\n• **Divya** — Performance Physio (₹999/session)\n\nPro+ memberships include PT sessions.",
      links: [{ label: "Meet coaches →", href: "/#trainers" }],
      suggestions: ["Book strength coach", "Yoga coach", "Pricing"],
    }),
  },
  {
    id: "hours",
    keywords: /(hour|timing|when.*open|close|24|sunday|holiday)/i,
    reply: () => ({
      text: "All branches open **05:00 — 23:30**, every day of the year. AI Concierge is always online.",
      links: [{ label: "All Chennai branches →", href: "/#locations" }],
      suggestions: ["Nearest branch", "Class schedule", "Book visit"],
    }),
  },
  // Branches
  {
    id: "velachery",
    keywords: /(velachery|flagship|phoenix)/i,
    reply: () => ({
      text: "**Velachery Flagship** — Phoenix Marketcity, Velachery Main Rd. 05:00–23:30 daily.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "omr",
    keywords: /(omr|sholinganallur|tech park|tidel)/i,
    reply: () => ({
      text: "**OMR Tech Park** — Sholinganallur. Built for the IT corridor. 05:00–23:00 daily.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "ecr",
    keywords: /(ecr|beach|akkarai|east coast)/i,
    reply: () => ({
      text: "**ECR Beach Studio** — Akkarai. Sunrise yoga + outdoor functional zone. 05:30–22:00 daily.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "anna",
    keywords: /(anna nagar)/i,
    reply: () => ({
      text: "**Anna Nagar Club** — 2nd Avenue. Family-friendly with kids zone. 05:30–22:30 daily.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "adyar",
    keywords: /(adyar|gandhi nagar)/i,
    reply: () => ({
      text: "**Adyar Wellness** — Gandhi Nagar. Wellness-first studio: yoga + recovery focus. 06:00–22:00 daily.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "nungambakkam",
    keywords: /(nungambakkam|khader)/i,
    reply: () => ({
      text: "**Nungambakkam Lab** — Khader Nawaz Khan Rd. Performance lab + InBody + DEXA scans. 05:30–23:00.",
      links: [{ label: "All branches →", href: "/#locations" }],
    }),
  },
  {
    id: "locations",
    keywords: /(location|where|address|branch|chennai|nearest|near me)/i,
    reply: () => ({
      text: "**6 Chennai branches**:\n• Velachery (Flagship)\n• ECR Beach Studio\n• OMR Tech Park\n• Anna Nagar Club\n• Adyar Wellness\n• Nungambakkam Lab",
      links: [{ label: "Branch list →", href: "/#locations" }],
      suggestions: ["Velachery details", "OMR details", "ECR details"],
    }),
  },
  {
    id: "contact",
    keywords: /(contact|reach|email|phone|whatsapp|call|number)/i,
    reply: () => ({
      text: "**Concierge** — concierge@elitefitai.in · +91 98400 73737. Replies within 24 hours.",
      links: [
        { label: "Contact page →", href: "/contact" },
        { label: "WhatsApp →", href: "https://wa.me/919840073737" },
      ],
    }),
  },
  {
    id: "transform",
    keywords: /(transform|before|after|result|success|story)/i,
    reply: () => ({
      text: "Members average **8 kg fat loss / 5 kg lean gain in 12 weeks**. See real Chennai transformations on the site.",
      links: [{ label: "View transformations →", href: "/#transformation" }],
      suggestions: ["Fat loss plan", "Hypertrophy plan", "Book consult"],
    }),
  },
  {
    id: "policy",
    keywords: /(refund|cancel|pause|freeze|hold|policy)/i,
    reply: () => ({
      text: "Pause membership **free up to 30 days/year** (medical or travel). Annual plans refundable pro-rata in the first 14 days.",
      links: [{ label: "Talk to concierge →", href: "/contact" }],
    }),
  },
  {
    id: "ai",
    keywords: /(ai|artificial|how.*work|tech|algorithm)/i,
    reply: () => ({
      text: "Our AI tracks **270+ data points** per member — recovery, sleep, HRV, lifts, macros — and re-tunes your plan weekly. No two members ever follow the same week.",
      suggestions: ["Free workout plan", "Free diet plan", "Book consult"],
    }),
  },
  {
    id: "hello",
    keywords: /^(hi|hello|hey|namaste|vanakkam|good (morning|evening|afternoon))/i,
    reply: () => ({
      text: "Vanakkam 👋 I'm **NOVA** — your ELITEFIT concierge. Ask me about pricing in ₹, branches, programs, or grab a free workout / diet plan.",
      suggestions: ["Pricing in ₹", "Nearest branch", "Free workout plan"],
    }),
  },
  {
    id: "thanks",
    keywords: /(thank|thanks|cool|nice|awesome|great|perfect)/i,
    reply: () => ({
      text: "Always 🙏 Anything else I can pull up?",
      suggestions: ["Pricing", "Free diet plan", "Book consultation"],
    }),
  },
];

function reply(input: string): ReturnType<Intent["reply"]> {
  const q = input.trim();
  // Score intents — pick the one with most keyword overlap.
  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of intents) {
    const match = q.match(it.keywords);
    if (match) {
      const score = match[0].length;
      if (score > bestScore) {
        bestScore = score;
        best = it;
      }
    }
  }
  if (best) return best.reply();

  return {
    text: "I can help with **pricing in ₹**, all 6 Chennai branches, our 9 protocols, trainer info, free **BMI / diet / workout** generators, or booking a private consultation. What would you like?",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "Free workout plan", href: "/tools/workout-plan" },
      { label: "Free diet plan", href: "/tools/diet-plan" },
      { label: "Book consult", href: "/consultation" },
    ],
    suggestions: ["Pricing in ₹", "Nearest branch", "Free workout plan"],
  };
}

// Tiny markdown — **bold** only, safe.
function renderText(t: string) {
  const parts = t.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="font-bold text-foreground">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

let idCounter = 1;

export function AIConcierge() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: idCounter++,
      from: "bot",
      text: "Vanakkam 👋 I'm **NOVA** — your ELITEFIT concierge. Ask me about pricing in ₹, branches, free workout/diet plans, or book a consultation.",
      suggestions: ["Pricing in ₹", "Nearest branch", "Free workout plan"],
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const send = (raw: string) => {
    const value = raw.trim();
    if (!value) return;
    setMsgs((m) => [...m, { id: idCounter++, from: "user", text: value }]);
    setText("");
    setTyping(true);
    window.setTimeout(
      () => {
        const r = reply(value);
        setMsgs((m) => [
          ...m,
          {
            id: idCounter++,
            from: "bot",
            text: r.text,
            links: r.links,
            suggestions: r.suggestions,
          },
        ]);
        setTyping(false);
      },
      520 + Math.random() * 380,
    );
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="hairline glass-card relative mb-4 flex w-[380px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-xl p-0"
          >
            {/* Aurora header */}
            <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/25 via-background to-accent/15 px-5 py-4">
              <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-accent/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-primary/30 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative grid size-10 place-items-center rounded-full border border-accent/40 bg-background/60 backdrop-blur">
                    <Bot className="size-5 text-accent" strokeWidth={1.6} />
                    <span className="absolute inset-0 animate-ping rounded-full border border-accent/40 opacity-50" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
                      NOVA
                      <Sparkles className="size-3 text-accent" />
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.3em] text-accent/80">
                      <span className="size-1 animate-pulse rounded-full bg-accent" />
                      Online · Chennai
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close concierge"
                  className="grid size-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="max-h-[55vh] min-h-[260px] space-y-3 overflow-y-auto px-5 py-4"
            >
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.from === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-primary to-indigo text-primary-foreground shadow-glow-primary"
                        : "rounded-bl-sm border border-border bg-surface/80 text-foreground backdrop-blur"
                    }`}
                  >
                    <div>{renderText(m.text)}</div>
                    {m.links && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent/20"
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                    {m.suggestions && m.suggestions.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.suggestions.map((s) => (
                          <button
                            key={s}
                            onClick={() => send(s)}
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-background/40 px-2.5 py-1 text-[10px] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                          >
                            <Zap className="size-2.5" />
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-surface/80 px-3 py-2.5 backdrop-blur">
                    <Bot className="size-3 text-accent" />
                    <span className="inline-flex gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.3s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.15s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-accent" />
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick prompts (only before first user msg) */}
            {msgs.filter((m) => m.from === "user").length === 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-border px-5 py-3">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    className="rounded-full border border-border bg-background/40 px-2.5 py-1 text-[10px] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={onSubmit}
              className="relative flex items-center gap-2 border-t border-border bg-background/40 px-3 py-2 backdrop-blur"
            >
              <input
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask NOVA anything…"
                className="flex-1 bg-transparent px-2 py-2 text-sm placeholder:text-muted-foreground/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!text.trim()}
                className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow-accent transition-transform hover:scale-110 disabled:opacity-40 disabled:hover:scale-100"
              >
                <Send className="size-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI concierge"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="group relative grid size-16 place-items-center rounded-full"
      >
        {/* orbit rings */}
        <span className="absolute inset-0 animate-ping rounded-full border border-accent/40 opacity-40" />
        <span
          className="absolute inset-[-6px] rounded-full border border-accent/20"
          style={{ animation: "spin 12s linear infinite" }}
        />
        <span
          className="absolute inset-[-10px] rounded-full border border-primary/20"
          style={{ animation: "spin 18s linear infinite reverse" }}
        />
        {/* gradient body */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-indigo to-accent shadow-glow-primary" />
        <span className="absolute inset-[2px] rounded-full bg-background/80 backdrop-blur" />
        <Bot
          className="relative z-10 size-7 text-accent drop-shadow-[0_0_8px_color-mix(in_oklab,var(--accent)_70%,transparent)]"
          strokeWidth={1.6}
        />
        {/* live dot */}
        <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-background">
          <span className="size-2 animate-pulse rounded-full bg-accent shadow-glow-accent" />
        </span>
      </motion.button>
    </div>
  );
}
