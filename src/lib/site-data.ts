// Central data for ELITEFIT (Chennai, India)

import { images } from "@/lib/images";

const strengthImg = images.facilityStrength;
const yogaImg = images.facilityYoga;
const recoveryImg = images.facilityRecovery;
const cardioImg = images.facilityCardio;
const boxingImg = images.facilityBoxing;
const pilatesImg = images.facilityPilates;
const cryoImg = images.facilityCryo;

export const BRAND = {
  name: "ELITEFIT",
  city: "Chennai",
  country: "India",
  email: "concierge@elitefitai.in",
  phone: "+91 98400 73737",
  whatsapp: "+91 98400 73737",
  flagship: "Phoenix Marketcity, Velachery Main Rd, Chennai 600042",
  hours: "05:00 — 23:30 · Open 365 days",
};

export const INR = (n: number) => "₹" + n.toLocaleString("en-IN");

export type Program = {
  id: string;
  name: string;
  cat: "Strength" | "Conditioning" | "Wellness" | "Performance";
  weeks: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All";
  image: string;
  tagline: string;
  summary: string;
  schedule: { week: string; focus: string; detail: string }[];
  outcomes: string[];
  includes: string[];
  pricePerMonth: number;
};

export const programs: Program[] = [
  {
    id: "hypertrophy-protocol",
    name: "Hypertrophy Protocol",
    cat: "Strength",
    weeks: "12 wks",
    level: "Intermediate",
    image: images.programHypertrophy,
    tagline: "Engineered muscle. Surgical volume.",
    summary:
      "A 12-week periodised plan to add lean mass with progressive overload, mind-muscle drills and recovery science calibrated to Chennai's climate.",
    schedule: [
      {
        week: "Wk 1–3",
        focus: "Foundation Block",
        detail: "Movement screen, RPE calibration, 12–15 rep hypertrophy base.",
      },
      {
        week: "Wk 4–6",
        focus: "Volume Block",
        detail: "Top sets + back-off, 4 sessions/wk, push/pull/legs/arms.",
      },
      {
        week: "Wk 7–9",
        focus: "Intensity Block",
        detail: "5×5 mechanical tension, drop-sets, advanced techniques.",
      },
      {
        week: "Wk 10–12",
        focus: "Peak & Deload",
        detail: "Heavy peak week, photoshoot prep, full recovery week.",
      },
    ],
    outcomes: [
      "3–6 kg lean muscle gain",
      "Strength PRs on Big 3 lifts",
      "Better posture & joint integrity",
      "Custom nutrition macros (veg & non-veg)",
    ],
    includes: [
      "4 coached sessions / week",
      "Body composition scan (DEXA-grade)",
      "Indian diet macro plan",
      "WhatsApp coach access",
    ],
    pricePerMonth: 6999,
  },
  {
    id: "powerlifting-path",
    name: "Powerlifting Path",
    cat: "Strength",
    weeks: "16 wks",
    level: "Advanced",
    image: images.programPowerlift,
    tagline: "Squat. Bench. Deadlift. Dominate.",
    summary:
      "A 16-week meet-prep template engineered to peak you for state and national powerlifting competitions.",
    schedule: [
      {
        week: "Wk 1–4",
        focus: "Hypertrophy Base",
        detail: "Accessory volume, technical refinement.",
      },
      {
        week: "Wk 5–9",
        focus: "Strength Block",
        detail: "Top-end singles, RPE 8, percentage work 80–87%.",
      },
      {
        week: "Wk 10–14",
        focus: "Peaking Block",
        detail: "Heavy doubles & singles, opener calibration.",
      },
      {
        week: "Wk 15–16",
        focus: "Taper & Meet Day",
        detail: "Deload, attempt selection, meet handler.",
      },
    ],
    outcomes: [
      "10–15% total increase",
      "Competition-ready technique",
      "Meet-day handling included",
    ],
    includes: [
      "3 coached sessions / week",
      "Form review on video",
      "Programmable Excel sheet",
      "Equipment fitting",
    ],
    pricePerMonth: 7999,
  },
  {
    id: "athletic-performance",
    name: "Athletic Performance",
    cat: "Performance",
    weeks: "10 wks",
    level: "Advanced",
    image: images.programAthletic,
    tagline: "Sprint faster. Jump higher. Recover smarter.",
    summary:
      "Built for cricket, football, badminton & combat athletes. VBT-driven sprint, plyometric and lactate training.",
    schedule: [
      {
        week: "Wk 1–3",
        focus: "Force Development",
        detail: "Max strength, isometrics, tendon prep.",
      },
      {
        week: "Wk 4–6",
        focus: "Power Conversion",
        detail: "Olympic lifts, plyos, sprint mechanics.",
      },
      {
        week: "Wk 7–9",
        focus: "Sport-Specific",
        detail: "Energy system match prep, agility, change of direction.",
      },
      {
        week: "Wk 10",
        focus: "Test & Validate",
        detail: "30m sprint, CMJ, broad jump, yo-yo IR1.",
      },
    ],
    outcomes: [
      "0.2–0.4s faster 30m sprint",
      "+5 cm vertical jump",
      "Sport-specific readiness score",
    ],
    includes: [
      "VBT sensor tracking",
      "Field testing",
      "GPS load monitoring",
      "Sports physio access",
    ],
    pricePerMonth: 8999,
  },
  {
    id: "fat-loss-engineered",
    name: "Fat Loss Engineered",
    cat: "Conditioning",
    weeks: "8 wks",
    level: "All",
    image: images.programFatLoss,
    tagline: "8 weeks. Real fat loss. Zero crash diets.",
    summary:
      "Metabolic conditioning + Indian-friendly meal plans engineered to drop 4–8 kg of fat while preserving muscle.",
    schedule: [
      {
        week: "Wk 1–2",
        focus: "Metabolic Reset",
        detail: "Daily 10k steps, sleep audit, baseline scan.",
      },
      {
        week: "Wk 3–5",
        focus: "Burn Block",
        detail: "HIIT 3×/wk + strength 3×/wk + nutrition tightening.",
      },
      {
        week: "Wk 6–7",
        focus: "Recomp Block",
        detail: "Calorie cycling, refeed days, fasted cardio.",
      },
      {
        week: "Wk 8",
        focus: "Reveal & Maintain",
        detail: "Final scan, maintenance plan handover.",
      },
    ],
    outcomes: [
      "4–8 kg fat loss",
      "Visible abs / definition",
      "Sustainable habits",
      "Improved HbA1c & lipids",
    ],
    includes: [
      "3 group HIIT + 3 strength sessions/wk",
      "Veg/Non-veg South Indian meal plan",
      "Weekly check-ins",
      "InBody scans every 2 weeks",
    ],
    pricePerMonth: 4999,
  },
  {
    id: "crossfit-open-prep",
    name: "CrossFit Open Prep",
    cat: "Performance",
    weeks: "12 wks",
    level: "Advanced",
    image: images.programCrossfit,
    tagline: "Made for the Open. Forged in the Box.",
    summary:
      "Gymnastics + barbell cycling + engine work to crush the CrossFit Open and qualify for Quarterfinals.",
    schedule: [
      {
        week: "Wk 1–4",
        focus: "Skill & Capacity",
        detail: "Muscle-ups, HSPU, double-unders, aerobic base.",
      },
      { week: "Wk 5–8", focus: "Mixed Modal", detail: "Open-style chippers, EMOMs, AMRAPs." },
      { week: "Wk 9–11", focus: "Open Simulation", detail: "Live judged workouts every Friday." },
      { week: "Wk 12", focus: "Open Week 1", detail: "Strategy, warm-up, retake decisions." },
    ],
    outcomes: ["Open Rx ready", "Unbroken sets at threshold", "Strategy + judging cert"],
    includes: [
      "5 sessions/week",
      "Skill seminars",
      "Open judging",
      "Worldwide leaderboard tracking",
    ],
    pricePerMonth: 6999,
  },
  {
    id: "body-recomposition",
    name: "Body Recomposition",
    cat: "Strength",
    weeks: "16 wks",
    level: "Intermediate",
    image: images.programRecomp,
    tagline: "Lose fat. Build muscle. Same body.",
    summary:
      "The hardest goal in fitness — done right. Lean protein, periodised lifting, smart cardio.",
    schedule: [
      { week: "Wk 1–4", focus: "Stabilise", detail: "Maintenance kcal, lift baseline." },
      { week: "Wk 5–10", focus: "Mini-Cuts", detail: "Alternate 2-wk cuts & maintenance windows." },
      { week: "Wk 11–14", focus: "Lean Bulk", detail: "Slight surplus, push strength." },
      { week: "Wk 15–16", focus: "Polish", detail: "Final tightening, photoshoot ready." },
    ],
    outcomes: [
      "Visible recomp on InBody",
      "Strength up while fat down",
      "Photo-ready conditioning",
    ],
    includes: ["Bi-weekly InBody", "Macro coaching", "Habit dashboard", "Optional photoshoot"],
    pricePerMonth: 5999,
  },
  {
    id: "recovery-mobility",
    name: "Recovery & Mobility",
    cat: "Wellness",
    weeks: "Ongoing",
    level: "All",
    image: images.programRecovery,
    tagline: "Move freely. Sleep deeply. Live longer.",
    summary:
      "Yoga, breathwork, soft-tissue work and cold/heat therapy — designed for desk-bound Chennai professionals.",
    schedule: [
      { week: "Mon", focus: "Hip & Lower Back", detail: "Mobility flow + foam rolling." },
      { week: "Wed", focus: "Shoulder & T-spine", detail: "Posture reset + breathwork." },
      { week: "Fri", focus: "Full-body Yin", detail: "Long holds, parasympathetic reset." },
      { week: "Sun", focus: "Contrast Therapy", detail: "Steam → cold plunge protocol." },
    ],
    outcomes: ["Zero desk-pain reports", "Better sleep score", "Joint range improvements"],
    includes: ["Unlimited yoga classes", "Sauna + cold plunge", "Massage credit", "Sleep tracking"],
    pricePerMonth: 3499,
  },
  {
    id: "womens-strong",
    name: "Women's Strong",
    cat: "Strength",
    weeks: "12 wks",
    level: "All",
    image: images.programWomens,
    tagline: "Strength is the new beautiful.",
    summary:
      "Female-only coaching pod for strength, confidence, hormonal health, and PCOS-friendly programming.",
    schedule: [
      { week: "Wk 1–3", focus: "Movement Mastery", detail: "Squat, hinge, push, pull." },
      { week: "Wk 4–8", focus: "Strength Block", detail: "Linear progression on Big 3." },
      { week: "Wk 9–12", focus: "Confidence Block", detail: "Aesthetic accessory + posing." },
    ],
    outcomes: ["First pull-up", "First bodyweight deadlift", "Improved PCOS markers"],
    includes: [
      "Women-only studio hours",
      "Female head coach",
      "PCOS-friendly meals",
      "Community circle",
    ],
    pricePerMonth: 4499,
  },
  {
    id: "corporate-reset",
    name: "Corporate Reset",
    cat: "Wellness",
    weeks: "6 wks",
    level: "Beginner",
    image: images.programCorporate,
    tagline: "Reclaim energy. Beat burnout.",
    summary:
      "6-week onboarding for IT & corporate professionals — gentle progression, lunch-hour HIIT, posture clinic.",
    schedule: [
      { week: "Wk 1–2", focus: "Movement Habit", detail: "20-min lunch HIIT, daily walks." },
      { week: "Wk 3–4", focus: "Strength Intro", detail: "2x strength, mobility for desk-back." },
      { week: "Wk 5–6", focus: "Sustainable Plan", detail: "3x week template, sleep & stress." },
    ],
    outcomes: ["Lower BP & resting HR", "Better posture", "Higher energy at 4pm"],
    includes: ["Office-hour slots", "Posture clinic", "Stress diary", "Corporate billing"],
    pricePerMonth: 2999,
  },
];

export type Trainer = {
  id: string;
  name: string;
  role: string;
  cert: string;
  experience: string;
  bio: string;
  spec: string[];
  img: string;
  languages: string[];
  pricePerSession: number;
};

export const trainers: Trainer[] = [
  {
    id: "praveen-raj",
    name: "Praveen",
    role: "Head of Strength",
    cert: "NSCA-CSCS · 12 yrs",
    experience: "12+ years",
    bio: "Former Tamil Nadu state powerlifter. Coached 40+ national medalists. Raw strength and hypertrophy programming, surgically precise.",
    spec: ["Powerlifting", "Olympic Lifting", "Hypertrophy"],
    img: images.trainer1,
    languages: ["Tamil", "English", "Hindi"],
    pricePerSession: 999,
  },
  {
    id: "priya-s",
    name: "Priya",
    role: "Wellness Director",
    cert: "ERYT-500 · 9 yrs",
    experience: "9 years",
    bio: "Yoga, breathwork and mobility expert. Brings calm precision and recovery science to Chennai's high-performers and busy professionals.",
    spec: ["Yoga", "Mobility", "Breathwork", "PCOS care"],
    img: images.trainer2,
    languages: ["Tamil", "English", "Malayalam"],
    pricePerSession: 799,
  },
  {
    id: "navin-k",
    name: "Navin",
    role: "Combat & HIIT Coach",
    cert: "Indian Boxing · 14 yrs",
    experience: "14 years",
    bio: "Boxing coach to two Asian Games medallists. Builds engines that don't quit — perfect for fat loss, fight prep, or sheer grit training.",
    spec: ["Boxing", "Conditioning", "MMA", "Fat Loss"],
    img: images.trainer3,
    languages: ["Tamil", "English"],
    pricePerSession: 899,
  },
  {
    id: "suresh-m",
    name: "Suresh",
    role: "CrossFit Box Lead",
    cert: "CF-L3 · 10 yrs",
    experience: "10 years",
    bio: "CrossFit Level-3 coach. Two-time Open regional qualifier. Specialises in gymnastics + barbell cycling for the Chennai engine.",
    spec: ["CrossFit", "Gymnastics", "Olympic Lifting"],
    img: images.trainer4,
    languages: ["Tamil", "English", "Telugu"],
    pricePerSession: 899,
  },
  {
    id: "kavya-r",
    name: "Kavya",
    role: "Women's Strong Lead",
    cert: "PN-L2 · ACE-CPT · 8 yrs",
    experience: "8 years",
    bio: "Female head coach for Women's Strong. PCOS-friendly programming, postnatal return-to-lift, and a strict no-judgement room.",
    spec: ["Strength", "PCOS", "Postnatal", "Nutrition"],
    img: images.trainer5,
    languages: ["Tamil", "English"],
    pricePerSession: 849,
  },
  {
    id: "divya-n",
    name: "Divya",
    role: "Performance Physio",
    cert: "MPT (Sports) · 7 yrs",
    experience: "7 years",
    bio: "Sports physio. Worked with TNPL cricket and ISL football teams. Return-to-play, gait analysis, niggle prevention.",
    spec: ["Sports Physio", "Gait", "Return-to-play", "Mobility"],
    img: images.trainer6,
    languages: ["Tamil", "English", "Hindi"],
    pricePerSession: 999,
  },
];

export type Plan = {
  id: string;
  name: string;
  monthly: number;
  tag: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  black?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 1099,
    tag: "01 // Core",
    features: [
      "Single branch access",
      "All group classes",
      "Locker + shower",
      "Free intro session",
    ],
    cta: "Start Training",
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 1899,
    tag: "02 // Most picked",
    features: [
      "All 6 Chennai branches",
      "Unlimited group + HIIT",
      "Monthly InBody scan",
      "2 PT sessions / month",
    ],
    cta: "Join Pro",
    highlight: true,
  },
  {
    id: "elite",
    name: "Elite",
    monthly: 2799,
    tag: "03 // Performance",
    features: [
      "Everything in Pro",
      "8 PT sessions / month",
      "Sauna + recovery lounge",
      "Custom nutrition plan",
    ],
    cta: "Go Elite",
  },
  {
    id: "black",
    name: "Black",
    monthly: 3499,
    tag: "04 // The Summit",
    features: [
      "Unlimited PT + classes",
      "Priority locker access",
      "Cryo + DEXA monthly",
      "Dedicated concierge",
    ],
    cta: "Apply for Black",
    black: true,
  },
];

// Duration-based discount tiers (vs typical Chennai premium gyms ~₹3,000/mo)
export type Duration = {
  id: "m1" | "m3" | "m6" | "m12";
  label: string;
  months: number;
  discount: number; // 0–1
  badge?: string;
};

export const durations: Duration[] = [
  { id: "m1", label: "Monthly", months: 1, discount: 0 },
  { id: "m3", label: "3 Months", months: 3, discount: 0.1, badge: "Save 10%" },
  { id: "m6", label: "6 Months", months: 6, discount: 0.18, badge: "Save 18%" },
  { id: "m12", label: "Annual", months: 12, discount: 0.3, badge: "Save 30% 🔥" },
];

export const locations = [
  {
    code: "MAA",
    city: "Velachery Flagship",
    country: "Chennai",
    hours: "05:00 — 23:30",
    area: "Phoenix Marketcity",
  },
  {
    code: "ECR",
    city: "ECR Beach Studio",
    country: "Chennai",
    hours: "05:30 — 22:00",
    area: "Akkarai",
  },
  {
    code: "OMR",
    city: "OMR Tech Park",
    country: "Chennai",
    hours: "05:00 — 23:00",
    area: "Sholinganallur",
  },
  {
    code: "ANN",
    city: "Anna Nagar Club",
    country: "Chennai",
    hours: "05:30 — 22:30",
    area: "2nd Avenue",
  },
  {
    code: "ADY",
    city: "Adyar Wellness",
    country: "Chennai",
    hours: "06:00 — 22:00",
    area: "Gandhi Nagar",
  },
  {
    code: "NUN",
    city: "Nungambakkam Lab",
    country: "Chennai",
    hours: "05:30 — 23:00",
    area: "Khader Nawaz Khan Rd",
  },
];

export const facilities = [
  {
    id: "strength-arena",
    title: "Strength Arena",
    tag: "Technogym + calibrated steel",
    img: strengthImg,
    description:
      "10,000 sq ft strength floor with force-plate platforms, GHDs, reverse hypers and competition-grade racks.",
  },
  {
    id: "zenith-yoga",
    title: "Zenith Yoga",
    tag: "Heated studio, ERYT instructors",
    img: yogaImg,
    description:
      "Heated 38°C studio with seven daily formats — Vinyasa, Yin, Ashtanga, breathwork.",
  },
  {
    id: "hyper-recovery",
    title: "Hyper-Recovery",
    tag: "Cryo, sauna, red light",
    img: recoveryImg,
    description: "−110°C cryo chamber, Finnish sauna, NormaTec compression and red-light therapy.",
  },
  {
    id: "cardio-arena",
    title: "Cardio Arena",
    tag: "Infinity treadmills",
    img: cardioImg,
    description: "Climate-tuned air, curved-belt treadmills and indoor running track.",
  },
  {
    id: "boxing-theatre",
    title: "Boxing Theatre",
    tag: "Olympic ring, sensor-tracked",
    img: boxingImg,
    description: "Olympic-spec ring, sensor-tracked heavy bags, BoxStar reaction trainers.",
  },
  {
    id: "pilates-reformer",
    title: "Pilates Reformer",
    tag: "Studio of seven",
    img: pilatesImg,
    description: "Seven Balanced Body reformers, semi-private classes capped at 6 athletes.",
  },
];
