import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SplitText } from "@/components/site/SplitText";
import { toast } from "sonner";

export const Route = createFileRoute("/tools/membership-card")({
  head: () => ({
    meta: [
      { title: "Membership Card Generator — ELITEFIT" },
      {
        name: "description",
        content:
          "Design your personalised ELITEFIT membership card with QR, tier and expiry. Premium preview, flip animation, download & share.",
      },
    ],
  }),
  component: CardPage,
});

const TIERS = ["Starter", "Pro", "Elite", "Black"] as const;
type Tier = (typeof TIERS)[number];

const TIER_STYLE: Record<Tier, { from: string; to: string; label: string }> = {
  Starter: { from: "#4338CA", to: "#22D3EE", label: "S" },
  Pro: { from: "#7C3AED", to: "#22D3EE", label: "P" },
  Elite: { from: "#0EA5E9", to: "#7C3AED", label: "E" },
  Black: { from: "#000000", to: "#7C3AED", label: "★" },
};

function makeId() {
  return "EF-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

function qrSvg(text: string) {
  // Tiny pseudo-QR — visual placeholder, deterministic from text
  const size = 21;
  const cells: boolean[] = [];
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  for (let i = 0; i < size * size; i++) {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    cells.push(h % 7 < 3);
  }
  // finder corners
  const finder = (cx: number, cy: number) => {
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 7; x++) {
        const on =
          y === 0 || y === 6 || x === 0 || x === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
        cells[(cy + y) * size + (cx + x)] = on;
      }
  };
  finder(0, 0);
  finder(size - 7, 0);
  finder(0, size - 7);
  const rects = cells
    .map((c, i) =>
      c
        ? `<rect x="${i % size}" y="${Math.floor(i / size)}" width="1" height="1" fill="#fff"/>`
        : "",
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${rects}</svg>`;
}

function CardPage() {
  const [name, setName] = useState("Karthik Raja");
  const [goal, setGoal] = useState("Hypertrophy");
  const [tier, setTier] = useState<Tier>("Elite");
  const [photo, setPhoto] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(false);
  const id = useMemo(() => makeId(), []);
  const expiry = useMemo(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
  }, []);
  const cardRef = useRef<HTMLDivElement>(null);
  const style = TIER_STYLE[tier];
  const qrUrl = `data:image/svg+xml;utf8,${encodeURIComponent(qrSvg(id + name))}`;

  const onPhoto = (f?: File | null) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhoto(r.result as string);
    r.readAsDataURL(f);
  };

  const download = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 540">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${style.from}"/>
          <stop offset="100%" stop-color="${style.to}"/>
        </linearGradient>
      </defs>
      <rect width="860" height="540" fill="#0A0A0B"/>
      <rect x="20" y="20" width="820" height="500" rx="18" fill="url(#g)" opacity="0.95"/>
      <text x="50" y="80" fill="#fff" font-family="Inter" font-weight="900" font-size="28" letter-spacing="4">ELITEFIT</text>
      <text x="50" y="110" fill="#fff" font-family="Inter" font-size="14" opacity="0.8" letter-spacing="3">${tier.toUpperCase()} MEMBER</text>
      <text x="50" y="420" fill="#fff" font-family="Inter" font-weight="800" font-size="40">${name}</text>
      <text x="50" y="450" fill="#fff" font-family="Inter" font-size="14" opacity="0.8">Goal: ${goal}</text>
      <text x="50" y="490" fill="#fff" font-family="JetBrains Mono" font-size="13" letter-spacing="2">${id}  ·  exp ${expiry}</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `elitefit-${id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Card downloaded");
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My ELITEFIT card", text: name, url });
      } catch {
        /* user canceled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };

  return (
    <main className="min-h-screen bg-background pt-24 text-foreground">
      <Nav />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          TOOL // Identity
        </p>
        <SplitText
          as="h1"
          mode="word"
          text="Your membership, materialised."
          className="text-balance text-5xl font-extrabold uppercase tracking-tighter md:text-7xl"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Inputs */}
          <div className="space-y-5">
            <Input label="Full name" value={name} onChange={setName} />
            <Input label="Fitness goal" value={goal} onChange={setGoal} />
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Membership tier
              </p>
              <div className="flex flex-wrap gap-2">
                {TIERS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTier(t)}
                    className={`border px-3 py-2 text-[11px] uppercase tracking-[0.2em] transition-all ${
                      tier === t
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-surface-2 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Profile photo (optional)
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onPhoto(e.target.files?.[0])}
                className="block w-full border border-border bg-surface p-2 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setFlipped((f) => !f)}
                className="border border-foreground/30 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
              >
                Flip card
              </button>
              <button
                onClick={download}
                className="bg-primary px-5 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground shadow-glow-primary"
              >
                Download
              </button>
              <button
                onClick={share}
                className="bg-accent px-5 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-accent-foreground"
              >
                Share
              </button>
            </div>
          </div>

          {/* Card preview */}
          <div
            className="relative mx-auto flex w-full max-w-[420px] items-center justify-center"
            style={{ perspective: 1400 }}
          >
            <motion.div
              ref={cardRef}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className="relative aspect-[16/10] w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT */}
              <div
                className="absolute inset-0 overflow-hidden rounded-2xl p-6 text-white shadow-[0_40px_80px_-20px_rgba(124,58,237,0.5)]"
                style={{
                  background: `linear-gradient(135deg, ${style.from}, ${style.to})`,
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-80">
                      ELITEFIT
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.3em] opacity-90">
                      {tier} Member
                    </p>
                  </div>
                  <div className="grid size-10 place-items-center rounded-full bg-white/20 font-bold backdrop-blur">
                    {style.label}
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-end gap-3">
                    {photo ? (
                      <img
                        src={photo}
                        alt=""
                        className="size-14 rounded-full border-2 border-white/40 object-cover"
                      />
                    ) : (
                      <div className="grid size-14 place-items-center rounded-full bg-white/15 text-lg font-bold">
                        {name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <div className="text-xl font-extrabold tracking-tight">{name}</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] opacity-80">
                        Goal · {goal}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] opacity-90">
                    <span>{id}</span>
                    <span>EXP {expiry}</span>
                  </div>
                </div>

                <div
                  className="absolute -right-10 -top-10 size-40 rounded-full opacity-40 blur-2xl"
                  style={{ background: "rgba(255,255,255,0.4)" }}
                />
              </div>

              {/* BACK */}
              <div
                className="absolute inset-0 overflow-hidden rounded-2xl bg-[#0A0A0B] p-6 text-white"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  border: "1px solid rgba(255,255,255,.1)",
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  Member QR
                </p>
                <div className="mt-3 grid grid-cols-[140px_1fr] gap-4">
                  <div className="bg-black p-2">
                    <img src={qrUrl} alt="QR" className="size-32" />
                  </div>
                  <div className="space-y-2 text-xs text-white/80">
                    <p>
                      Scan at any Chennai branch for instant check-in, class booking and locker
                      assignment.
                    </p>
                    <p className="font-mono text-accent">{id}</p>
                    <p>Valid through {expiry}</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-6 right-6 text-[9px] uppercase tracking-[0.25em] text-white/40">
                  ELITEFIT · Velachery · OMR · ECR · Anna Nagar
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
