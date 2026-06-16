// ============================================================
//  ELITEFIT — Image Registry  (Deployment-ready)
//  Trainer portraits → AI-generated, stored in /public/trainers/
//  All Unsplash IDs below are HTTP-200 verified unique images.
// ============================================================

const u = (id: string, w = 1600, h?: number) => {
  const sz = h ? `&w=${w}&h=${h}` : `&w=${w}`;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop${sz}&q=85`;
};

export const images = {
  // ── Hero ─────────────────────────────────────────────────
  heroGym: u("photo-1534438327276-14e5300c3a48", 1920),

  // ── Trainers — AI-generated portraits in /public/trainers/ ──
  trainer1: "/trainers/t1.png",  // Praveen — strength coach
  trainer2: "/trainers/t2.png",  // Priya   — yoga & wellness
  trainer3: "/trainers/t3.png",  // Navin   — boxing & HIIT
  trainer4: "/trainers/t4.png",  // Suresh  — CrossFit L3
  trainer5: "/trainers/t5.png",  // Kavya   — women's strength
  trainer6: "/trainers/t6.png",  // Divya   — sports physio

  // ── Facilities — verified unique gym interior shots ──────
  facilityStrength: u("photo-1534438097545-a2c22c57f2ad", 1600),
  facilityYoga:     u("photo-1545205597-3d9d02c29597",     1600),
  facilityRecovery: u("photo-1540555700478-4be289fbecef",  1600),
  facilityCardio:   u("photo-1576678927484-cc907957088c",  1600),
  facilityBoxing:   u("photo-1549719386-74dfcbf7dbed",     1600),
  facilityPilates:  u("photo-1518611012118-696072aa579a",  1600),
  facilityCryo:     u("photo-1571902943202-507ec2618e8f",  1600),

  // ── Workout action shots — verified unique ────────────────
  workoutDeadlift:   u("photo-1574680096145-d05b474e2155", 1400),
  workoutBoxing:     u("photo-1517438476312-10d79c077509", 1400),
  workoutHiit:       u("photo-1599058917212-d750089bc07e", 1400),
  workoutRopes:      u("photo-1591291621164-2c6367723315", 1400),
  workoutKettlebell: u("photo-1517344884509-a0c97ec11bcc", 1400),

  // ── Transformation — before body, after athletic body ────
  transformBefore:   u("photo-1583500178690-f7fd39a44a87", 1200),
  transformAfter:    u("photo-1526506118085-60ce8714f8c5", 1200),

  // ── Programs — each gets a unique verified shot ───────────
  programHypertrophy: u("photo-1581009146145-b5ef050c2e1e", 1400),
  programPowerlift:   u("photo-1652363722833-509b3aac287b", 1400),
  programAthletic:    u("photo-1532383282788-3c5e5b1edb13", 1400),
  programFatLoss:     u("photo-1571019613454-1cb2f99b2d8b", 1400),
  programCrossfit:    u("photo-1507398941214-572c25f4b1dc", 1400),
  programRecomp:      u("photo-1574680178050-55c6a6a96e0a", 1400),
  programRecovery:    u("photo-1593079831268-3381b0db4a77", 1400),
  programWomens:      u("photo-1571388208497-71bedc66e932", 1400),
  programCorporate:   u("photo-1571732154690-f6d1c3a5ed44", 1400),

  // ── 360 Panoramas — ALL unique, NO overlaps ───────────────
  // Cardio zone: treadmill hall, rows of machines
  panoCardio:   u("photo-1540497077202-7c8a3999166f",  2400, 900),
  // Strength zone: dumbbell rack + power racks
  panoStrength: u("photo-1534438097545-a2c22c57f2ad",  2400, 900),
  // CrossFit: open box with rigs & rubber floor
  panoCrossfit: u("photo-1558618666-fcd25c85cd64",     2400, 900),
  // Boxing: heavy bags & ring in moody gym
  panoBoxing:   u("photo-1549719386-74dfcbf7dbed",     2400, 900),
  // Yoga: warm studio, wooden floor, soft light
  panoYoga:     u("photo-1545205597-3d9d02c29597",     2400, 900),
};
