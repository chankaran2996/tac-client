// ---------------------------------------------------------------------------
// Procedural choreography for the 3D mannequin dancer.
// Each move function takes time in seconds and returns a pose (angles in rad).
//
// Pose keys (all optional, missing = neutral):
//   rootYaw  whole-body turn           lift     hop height
//   hipsX    side shift                hipsSway hip tilt (z)     hipsYaw hip twist
//   spineX   lean forward (+)          spineZ   side bend        chestYaw chest twist
//   headX    nod down (+)              headZ    head tilt        headYaw  look sideways
//   For each side prefix l / r:
//   ShF  arm raise forward (+)        ShO  arm raise outward (+, ~2.9 = straight up)
//   El   elbow bend (+)               ThF  thigh lift forward (+)
//   ThO  thigh outward (+)            Kn   knee bend (+)
// ---------------------------------------------------------------------------

export const NEUTRAL = {
  rootYaw: 0, lift: 0, hipsX: 0, hipsSway: 0, hipsYaw: 0,
  spineX: 0.03, spineZ: 0, chestYaw: 0, headX: 0, headZ: 0, headYaw: 0,
  lShF: 0, lShO: 0.12, lEl: 0.2, rShF: 0, rShO: 0.12, rEl: 0.2,
  lThF: 0.05, lThO: 0.04, lKn: 0.1, rThF: 0.05, rThO: 0.04, rKn: 0.1,
};
export const POSE_KEYS = Object.keys(NEUTRAL);

const { sin, cos, abs, max, min, floor, PI } = Math;
const TAU = PI * 2;
const beat = (t, bpm) => (t * bpm) / 60 * TAU; // one beat = 2π
const dip = (p) => 0.5 - 0.5 * cos(p); // 0 → 1 → 0 every beat
const pos = (x) => max(0, x);

const withNeutral = (p) => ({ ...NEUTRAL, ...p });

// ---- Hip Hop: groove bounce, chest pops, swinging arms ---------------------
function hiphop(t) {
  const p = beat(t, 96);
  const d = dip(p);
  const h = sin(p / 2);
  return withNeutral({
    hipsX: 0.09 * h,
    hipsYaw: 0.18 * h,
    hipsSway: 0.05 * h,
    spineX: 0.14 + 0.16 * d,
    chestYaw: -0.22 * h,
    headX: 0.05 + 0.22 * d,
    headYaw: 0.15 * h,
    lShF: 0.35 + 0.55 * h, lShO: 0.25, lEl: 1.3 + 0.35 * d,
    rShF: 0.35 - 0.55 * h, rShO: 0.25, rEl: 1.3 + 0.35 * d,
    lThF: 0.15 + 0.25 * d + 0.25 * pos(h), lThO: 0.12, lKn: 0.3 + 0.5 * d + 0.4 * pos(h),
    rThF: 0.15 + 0.25 * d + 0.25 * pos(-h), rThO: 0.12, rKn: 0.3 + 0.5 * d + 0.4 * pos(-h),
  });
}

// ---- Bollywood: hands up, "screw the bulb" wrists, hip sway, side steps ----
function bollywood(t) {
  const p = beat(t, 112);
  const h = sin(p / 2);
  const d = dip(p);
  return withNeutral({
    rootYaw: 0.35 * sin(p / 8),
    hipsX: 0.13 * h,
    hipsSway: 0.14 * h,
    hipsYaw: 0.12 * sin(p / 2 + 1),
    spineZ: -0.1 * h,
    chestYaw: 0.18 * h,
    headZ: -0.16 * h,
    headYaw: 0.2 * h,
    lShO: 1.7 + 1.0 * (0.5 + 0.5 * h), lShF: 0.3 + 0.2 * sin(p), lEl: 0.5 + 0.45 * sin(p * 2),
    rShO: 1.7 + 1.0 * (0.5 - 0.5 * h), rShF: 0.3 + 0.2 * sin(p + PI), rEl: 0.5 + 0.45 * sin(p * 2 + PI),
    lThF: 0.1, lThO: 0.06 + 0.16 * pos(h), lKn: 0.18 + 0.2 * d,
    rThF: 0.1, rThO: 0.06 + 0.16 * pos(-h), rKn: 0.18 + 0.2 * d,
  });
}

// ---- Folk / Bhangra: arms in a V, shoulder bounce, alternating knee lifts --
function folk(t) {
  const p = beat(t, 124);
  const q = sin(p / 2);
  const d = dip(p);
  return withNeutral({
    lift: 0.07 * abs(sin(p / 2)),
    spineX: -0.08 + 0.06 * d,
    chestYaw: 0.15 * q,
    headX: -0.1 + 0.1 * d,
    headZ: 0.1 * q,
    lShO: 2.35 + 0.25 * sin(p), lShF: 0.25, lEl: 0.35 + 0.35 * d,
    rShO: 2.35 + 0.25 * sin(p), rShF: 0.25, rEl: 0.35 + 0.35 * d,
    lThF: 0.05 + 1.15 * pos(q), lThO: 0.08, lKn: 0.15 + 1.7 * pos(q),
    rThF: 0.05 + 1.15 * pos(-q), rThO: 0.08, rKn: 0.15 + 1.7 * pos(-q),
  });
}

// ---- Western / Contemporary: slow flowing arms, arches, lunges, turns ------
function western(t) {
  const p = beat(t, 72) * 0.5;
  return withNeutral({
    rootYaw: 0.6 * sin(p * 0.35),
    hipsX: 0.1 * sin(p * 0.5),
    spineX: 0.28 * sin(p),
    spineZ: 0.18 * sin(p * 0.5),
    chestYaw: 0.25 * sin(p * 0.5 + 1),
    headX: -0.25 * sin(p),
    headZ: 0.15 * sin(p * 0.5 + 0.5),
    lShO: 1.3 + 1.1 * sin(p), lShF: 0.5 + 0.5 * sin(p + 1), lEl: 0.35 + 0.4 * sin(p + 2),
    rShO: 1.3 + 1.1 * sin(p + 2.2), rShF: 0.5 + 0.5 * sin(p + 3.2), rEl: 0.35 + 0.4 * sin(p + 4.2),
    lThF: 0.3 + 0.35 * sin(p), lThO: 0.1, lKn: 0.35 + 0.45 * sin(p),
    rThF: -0.25 + 0.1 * sin(p), rThO: 0.12, rKn: 0.12,
  });
}

// ---- Tamil Rap / Kuthu: sharp hits that snap on every beat -----------------
const kuthuFrames = [
  { spineX: 0.2, hipsYaw: 0.3, chestYaw: -0.2, headYaw: -0.3,
    lShF: 1.45, lShO: 0.1, lEl: 0.15, rShF: 0.3, rShO: 0.35, rEl: 1.7,
    lThF: 0.3, lKn: 0.55, rThF: 0.25, rKn: 0.5, lThO: 0.12, rThO: 0.12 },
  { hipsYaw: -0.3, headZ: 0.18, headYaw: 0.25, spineX: 0.05,
    lShF: -0.2, lShO: 0.65, lEl: 0.3, rShF: -0.2, rShO: 0.65, rEl: 0.3,
    lThF: 0.15, lKn: 0.25, rThF: 0.15, rKn: 0.25, lThO: 0.2, rThO: 0.2 },
  { headX: -0.15, chestYaw: 0.25,
    lShF: 0.85, lShO: 0.2, lEl: 2.2, rShO: 2.85, rShF: 0.1, rEl: 0.1,
    lThF: 0.75, lKn: 1.2, rThF: 0.05, rKn: 0.12 },
  { spineX: 0.38, hipsX: 0.1, headX: 0.25,
    lShF: 0.8, lShO: 0.65, lEl: 1.0, rShF: 0.8, rShO: 0.65, rEl: 1.0,
    lThF: 0.5, lKn: 0.9, rThF: 0.5, rKn: 0.9, lThO: 0.25, rThO: 0.25 },
];
function tamilrap(t) {
  const p = (t * 100) / 60;
  const n = floor(p);
  const f = p - n;
  const e = 1 - Math.pow(1 - min(1, f * 4), 4); // snap fast, then hold
  const a = withNeutral(kuthuFrames[n % 4]);
  const b = withNeutral(kuthuFrames[(n + 1) % 4]);
  const out = {};
  for (const k of POSE_KEYS) out[k] = a[k] + (b[k] - a[k]) * e;
  out.lift = 0.03 * abs(sin(p * PI));
  return out;
}

// ---- Freestyle / Custom: flows through every style ------------------------
const rotation = [hiphop, bollywood, folk, tamilrap, western];
function custom(t) {
  const seg = 6; // seconds per style
  const i = floor(t / seg) % rotation.length;
  const f = (t % seg) / seg;
  const a = rotation[i](t);
  if (f < 0.85) return a;
  const b = rotation[(i + 1) % rotation.length](t);
  const w = (f - 0.85) / 0.15;
  const out = {};
  for (const k of POSE_KEYS) out[k] = a[k] + (b[k] - a[k]) * w;
  return out;
}

export const moves = { hiphop, bollywood, folk, western, tamilrap, custom };
