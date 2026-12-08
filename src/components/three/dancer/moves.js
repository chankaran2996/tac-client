// ---------------------------------------------------------------------------
// Procedural choreography for the 3D mannequin dancer.
// One move per dance style id in data/content.js.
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

// ---- Shared helpers ---------------------------------------------------------
const mix = (a, b, w) => {
  const out = {};
  for (const k of POSE_KEYS) out[k] = a[k] + (b[k] - a[k]) * w;
  return out;
};

// Steps through key poses on the beat: snaps quickly into each pose, then holds.
// `sharp` = how fast the snap is (higher = harder hit).
const snapper = (frames, bpm, sharp = 4) => (t) => {
  const p = (t * bpm) / 60;
  const n = floor(p);
  const e = 1 - Math.pow(1 - min(1, (p - n) * sharp), 4);
  return mix(withNeutral(frames[n % frames.length]), withNeutral(frames[(n + 1) % frames.length]), e);
};

// 0 → 1 for a short hit right on each beat, decaying fast.
const hitOf = (t, bpm, decay = 12) => {
  const p = (t * bpm) / 60;
  return Math.exp(-(p - floor(p)) * decay);
};

// ---- Popping: robot angles + a sharp muscle "hit" on every beat ------------
const popFrames = [
  { headYaw: 0.45, lShF: 1.57, lShO: 0.1, lEl: 1.57, rShF: 0.1, rShO: 1.5, rEl: 1.57,
    lThF: 0.2, lKn: 0.35, rThF: 0.2, rKn: 0.35, lThO: 0.12, rThO: 0.12 },
  { headYaw: -0.45, rShF: 1.57, rShO: 0.1, rEl: 1.57, lShF: 0.1, lShO: 1.5, lEl: 1.57,
    lThF: 0.2, lKn: 0.35, rThF: 0.2, rKn: 0.35, lThO: 0.12, rThO: 0.12 },
  { headZ: 0.22, lShO: 1.55, lEl: 0.05, rShO: 1.55, rEl: 0.05, spineZ: 0.08,
    lThF: 0.1, lKn: 0.2, rThF: 0.1, rKn: 0.2, lThO: 0.18, rThO: 0.18 },
  { spineX: 0.22, headX: 0.22, lShF: 0.6, lShO: 0.4, lEl: 2.0, rShF: 0.6, rShO: 0.4, rEl: 2.0,
    lThF: 0.45, lKn: 0.85, rThF: 0.45, rKn: 0.85, lThO: 0.2, rThO: 0.2 },
];
const popSnap = snapper(popFrames, 92, 9);
function popping(t) {
  const out = popSnap(t);
  const hit = hitOf(t, 92, 14);
  out.spineX -= 0.18 * hit;
  out.headX -= 0.12 * hit;
  out.lKn += 0.25 * hit;
  out.rKn += 0.25 * hit;
  out.lEl += 0.15 * hit;
  out.rEl += 0.15 * hit;
  return out;
}

// ---- Locking: point, lock, knee drop, arms up — freeze on each one ---------
const lockFrames = [
  { rootYaw: 0.35, rShF: 1.5, rShO: 0.3, rEl: 0.05, lShO: 0.45, lShF: 0.1, lEl: 1.7, headYaw: 0.35,
    lThF: 0.2, lKn: 0.3, rThF: 0.35, rKn: 0.35 },
  { spineX: -0.06, headX: -0.12, lShF: 0.9, lShO: 0.3, lEl: 2.3, rShF: 0.9, rShO: 0.3, rEl: 2.3,
    lThF: 0.15, lKn: 0.2, rThF: 0.15, rKn: 0.2 },
  { spineX: 0.45, headX: 0.2, lShF: 1.1, lShO: 0.2, lEl: 0.25, rShF: 1.1, rShO: 0.2, rEl: 0.25,
    lThF: 0.95, lKn: 1.5, rThF: 0.95, rKn: 1.5, lThO: 0.25, rThO: 0.25 },
  { rootYaw: -0.3, headX: -0.25, lShO: 2.6, lShF: 0.2, lEl: 0.15, rShO: 2.6, rShF: 0.2, rEl: 0.15,
    lThF: 0.1, lKn: 0.15, rThF: 0.4, rKn: 0.5 },
];
const lockSnap = snapper(lockFrames, 104, 6);
function locking(t) {
  const out = lockSnap(t);
  // wrist-roll shimmer in the elbows between hits
  const w = sin(beat(t, 104) * 2) * 0.12;
  out.lEl += w;
  out.rEl -= w;
  return out;
}

// ---- Breaking: toprock cross-steps, then a get-down crouch every 8 beats ---
const crouch = withNeutral({
  spineX: 0.7, headX: -0.2, headYaw: 0.3, chestYaw: 0.3,
  lThF: 1.5, lKn: 2.2, rThF: 1.1, rKn: 1.9, lThO: 0.3, rThO: 0.35,
  rShF: 1.3, rShO: 0.3, rEl: 0.15, lShF: 0.4, lShO: 0.9, lEl: 1.6,
});
function breaking(t) {
  const p = beat(t, 110);
  const h = sin(p / 2);
  const d = dip(p);
  const top = withNeutral({
    lift: 0.04 * abs(h),
    rootYaw: 0.35 * h,
    spineX: -0.05 + 0.08 * d,
    chestYaw: -0.25 * h,
    headYaw: 0.2 * h,
    lShO: 0.9 + 0.6 * pos(h), lShF: 0.6 - 0.6 * h, lEl: 0.9,
    rShO: 0.9 + 0.6 * pos(-h), rShF: 0.6 + 0.6 * h, rEl: 0.9,
    lThF: 0.1 + 0.9 * pos(h), lThO: 0.02 + 0.12 * pos(-h), lKn: 0.2 + 1.0 * pos(h),
    rThF: 0.1 + 0.9 * pos(-h), rThO: 0.02 + 0.12 * pos(h), rKn: 0.2 + 1.0 * pos(-h),
  });
  const bar = ((t * 110) / 60) % 8;
  const w = bar < 6 ? 0 : bar < 6.5 ? (bar - 6) / 0.5 : bar < 7.5 ? 1 : 1 - (bar - 7.5) / 0.5;
  return mix(top, crouch, w);
}

// ---- House: jacking torso, loose arms and shuffling footwork ---------------
function house(t) {
  const p = beat(t, 124);
  const d = dip(p);
  const h = sin(p / 2);
  const q = sin(p);
  return withNeutral({
    lift: 0.03 * d,
    rootYaw: 0.4 * sin(p / 16),
    hipsX: 0.12 * h,
    hipsYaw: 0.25 * sin(p / 2 + 0.8),
    spineX: 0.05 + 0.25 * d,
    chestYaw: 0.15 * h,
    headX: 0.05 + 0.2 * d,
    lShF: 0.3 + 0.3 * d, lShO: 0.5 + 0.2 * h, lEl: 1.0 + 0.3 * q,
    rShF: 0.3 + 0.3 * d, rShO: 0.5 - 0.2 * h, rEl: 1.0 - 0.3 * q,
    lThF: 0.15 + 0.35 * pos(h), lThO: 0.06 + 0.28 * pos(-q), lKn: 0.25 + 0.25 * d + 0.5 * pos(h),
    rThF: 0.15 + 0.35 * pos(-h), rThO: 0.06 + 0.28 * pos(q), rKn: 0.25 + 0.25 * d + 0.5 * pos(-h),
  });
}

// ---- Krump: chest pops, stomps, arm swings and jabs — heavy and wide -------
const krumpFrames = [
  { spineX: -0.25, headX: -0.25, lShO: 1.2, lShF: 0.3, lEl: 1.8, rShO: 1.2, rShF: 0.3, rEl: 1.8,
    lThF: 0.3, lKn: 0.6, rThF: 0.3, rKn: 0.6, lThO: 0.3, rThO: 0.3 },
  { spineX: 0.4, headX: 0.2, lShF: 0.8, lShO: 0.3, lEl: 0.3, rShF: -0.3, rShO: 0.4, rEl: 0.6,
    lThF: 0.3, lKn: 0.7, rThF: 1.1, rKn: 1.3, lThO: 0.3, rThO: 0.25 },
  { spineX: 0.3, chestYaw: 0.4, hipsYaw: 0.2, rShF: 2.2, rShO: 0.5, rEl: 0.3, lShF: -0.4, lShO: 0.5, lEl: 0.8,
    lThF: 0.45, lKn: 0.85, rThF: 0.45, rKn: 0.85, lThO: 0.3, rThO: 0.3 },
  { chestYaw: -0.4, hipsYaw: -0.2, spineX: 0.2, lShF: 1.5, lShO: 0.2, lEl: 0.1, rShF: 0.6, rShO: 0.3, rEl: 2.0,
    lThF: 0.5, lKn: 0.9, rThF: 0.35, rKn: 0.7, lThO: 0.3, rThO: 0.3 },
];
const krumpSnap = snapper(krumpFrames, 84, 7);
function krump(t) {
  const out = krumpSnap(t);
  const hit = hitOf(t, 168, 10); // chest pops on the half-beat too
  out.spineX -= 0.2 * hit;
  out.headX -= 0.15 * hit;
  return out;
}

// ---- Commercial: music-video hits — V arms, hair flip, points, hip hits ----
const commercialFrames = [
  { hipsX: 0.12, hipsSway: 0.15, headX: -0.2, lShO: 2.7, lEl: 0.05, rShO: 2.7, rEl: 0.05,
    lThF: 0.1, lKn: 0.15, rThF: 0.25, rKn: 0.4, rThO: 0.15 },
  { headX: 0.3, chestYaw: 0.3, lShF: 1.4, lShO: 0.2, lEl: 2.0, rShF: 1.4, rShO: 0.2, rEl: 2.0,
    lThF: 0.3, lKn: 0.5, rThF: 0.3, rKn: 0.5 },
  { headZ: 0.35, headX: -0.3, hipsX: -0.12, hipsSway: -0.15, rShO: 2.4, rShF: 0.3, rEl: 1.6, lShO: 0.3, lEl: 0.4,
    lThO: 0.25, lThF: 0.15, lKn: 0.25 },
  { rootYaw: 0.4, spineZ: 0.15, lShO: 1.5, lShF: 0.2, lEl: 0.05, rShF: 0.2, rShO: 0.4, rEl: 1.6, headYaw: -0.4,
    lThF: 0.2, lKn: 0.3, rThF: 0.2, rKn: 0.3, lThO: 0.2 },
];
const commercialSnap = snapper(commercialFrames, 118, 6);
function commercial(t) {
  const out = commercialSnap(t);
  const d = dip(beat(t, 118));
  out.lKn += 0.2 * d;
  out.rKn += 0.2 * d;
  out.lThF += 0.1 * d;
  out.rThF += 0.1 * d;
  return out;
}

// ---- Jazz Funk: sharp, sassy arm lines over smooth rolling hips -------------
const jazzArms = [
  { headZ: 0.15, lShF: 1.3, lShO: 0.6, lEl: 2.4, rShF: 1.3, rShO: 0.6, rEl: 2.4 },
  { headYaw: 0.3, rShO: 2.5, rShF: 0.6, rEl: 0.05, lShO: 0.4, lEl: 1.5 },
  { chestYaw: 0.3, lShO: 0.7, lEl: 1.9, rShF: 1.2, rShO: 0.3, rEl: 0.1, headYaw: -0.3 },
  { spineX: 0.25, headX: 0.2, lShO: 0.3, rShO: 0.3, lEl: 0.6, rEl: 0.6 },
];
const jazzSnap = snapper(jazzArms, 100, 5);
function jazzfunk(t) {
  const out = jazzSnap(t);
  const p = beat(t, 100) / 2;
  out.hipsX = 0.12 * sin(p);
  out.hipsSway = 0.12 * cos(p);
  out.hipsYaw = 0.15 * sin(p + 0.6);
  out.spineZ += -0.08 * sin(p);
  out.lThF = 0.15 + 0.2 * pos(sin(p));
  out.rThF = 0.15 + 0.2 * pos(-sin(p));
  out.lKn = 0.3 + 0.3 * pos(sin(p));
  out.rKn = 0.3 + 0.3 * pos(-sin(p));
  out.lThO = 0.12;
  out.rThO = 0.12;
  return out;
}

// ---- Waacking: fast arm whips over the head, upright posture, then a pose --
const waackPose = withNeutral({
  spineX: -0.08, headX: -0.25, headYaw: 0.35,
  rShO: 2.85, rShF: 0.1, rEl: 0.1, lShO: 0.7, lShF: 0.1, lEl: 1.9,
  lThF: 0.05, lKn: 0.1, rThF: 0.35, rKn: 0.45, rThO: 0.12,
});
function waacking(t) {
  const p = beat(t, 120);
  const h = sin(p / 2);
  const whip = withNeutral({
    spineX: -0.06,
    chestYaw: 0.12 * sin(p),
    headYaw: 0.3 * Math.tanh(3 * h),
    lShO: 1.65 + 1.25 * sin(p), lShF: 0.4 + 0.4 * cos(p), lEl: 0.4 + 1.2 * pos(sin(p + 1.2)),
    rShO: 1.65 + 1.25 * sin(p + PI), rShF: 0.4 + 0.4 * cos(p + PI), rEl: 0.4 + 1.2 * pos(sin(p + PI + 1.2)),
    lThF: 0.1 + 0.3 * pos(h), lKn: 0.15 + 0.4 * pos(h),
    rThF: 0.1 + 0.3 * pos(-h), rKn: 0.15 + 0.4 * pos(-h),
  });
  const bar = ((t * 120) / 60) % 8;
  const w = bar < 6 ? 0 : bar < 6.3 ? (bar - 6) / 0.3 : bar < 7.6 ? 1 : 1 - (bar - 7.6) / 0.4;
  return mix(whip, waackPose, w);
}

// ---- Dancehall: whining hips, deep bounce, flicking arms -------------------
function dancehall(t) {
  const p = beat(t, 100);
  const d = dip(p);
  const r = p / 2;
  const h = sin(r);
  return withNeutral({
    lift: 0.02 * d,
    hipsX: 0.14 * sin(r),
    hipsSway: 0.18 * cos(r),
    hipsYaw: 0.12 * sin(r + 1),
    spineX: 0.2 + 0.08 * d,
    spineZ: -0.06 * cos(r),
    chestYaw: -0.15 * sin(r),
    headX: 0.1 + 0.1 * d,
    headYaw: 0.2 * sin(p / 4),
    lShF: 0.5 + 0.6 * pos(h), lShO: 0.45 + 0.15 * d, lEl: 1.3 - 0.6 * pos(h),
    rShF: 0.5 + 0.6 * pos(-h), rShO: 0.45 + 0.15 * d, rEl: 1.3 - 0.6 * pos(-h),
    lThF: 0.4 + 0.15 * d, lThO: 0.22, lKn: 0.7 + 0.3 * d,
    rThF: 0.4 + 0.15 * d, rThO: 0.22, rKn: 0.7 + 0.3 * d,
  });
}

// ---- Freestyle: flows from one style into the next ------------------------
const rotation = [hiphop, popping, house, locking, waacking, dancehall, krump, jazzfunk, breaking, commercial];
function freestyle(t) {
  const seg = 5; // seconds per style
  const i = floor(t / seg) % rotation.length;
  const f = (t % seg) / seg;
  const a = rotation[i](t);
  if (f < 0.85) return a;
  return mix(a, rotation[(i + 1) % rotation.length](t), (f - 0.85) / 0.15);
}

export const moves = {
  hiphop, freestyle, popping, locking, breaking, house, krump, commercial, jazzfunk, waacking, dancehall,
};
