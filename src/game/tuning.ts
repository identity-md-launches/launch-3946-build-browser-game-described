// Every number that decides how a meeting plays, in one place.
// Distances are world units, times are seconds. The table top is y = TABLE_Y,
// the head of the table (where the pigeon chairs) is at negative z, and the
// camera sits past the foot of the table at positive z.

export const ROUND_SECONDS = 40;
export const MAX_MISSES = 3;

export const TABLE_Y = 1.5;
export const TABLE_HALF_WIDTH = 2.35;
export const TABLE_HEAD_Z = -4.9;
export const TABLE_FOOT_Z = 7;

/** Papers appear here, out of view, and count as read once they pass READ_Z. */
export const SPAWN_Z = 3.2;
export const READ_Z = -4.4;

/** Where the pigeon may stand. */
export const PIGEON_X = 1.95;
export const PIGEON_BACK = -4;
export const PIGEON_FRONT = -1.9;
export const PIGEON_HOME = -3.3;
export const PIGEON_SPEED = 7.6;
/** World units per radian of look: a mouse or a dragging thumb slides the pigeon directly. */
export const LOOK_SLIDE = 3.4;

/** The beak comes down this far in front of the feet. */
export const BEAK_AHEAD = 0.95;
export const REACH_X = 0.95;
export const REACH_FAR = 1;
export const REACH_NEAR = 1.15;

export const PECK_RECOVER = 0.15;
export const WHIFF_RECOVER = 0.27;
/** A peck pressed a moment early still lands when the paper arrives. */
export const PECK_BUFFER = 0.13;

export const REPORT_FROM = 9;
export const REPORT_CHANCE = 0.2;
export const REPORT_KNOCK = 0.8;

export const PAGE_POINTS = 100;
/** Papers in a row needed for x2, x3, x4 and x5. */
export const STREAK_STEPS: readonly number[] = [4, 9, 15, 22];

export const BREAD_SECONDS = 2.5;
export const BOW_SECONDS = 1.7;

const mix = (a: number, b: number, t: number): number => a + (b - a) * Math.min(1, Math.max(0, t));

/** Seconds between papers at this moment of the round. */
export function paperGap(time: number): number {
  return mix(1.8, 0.66, Math.pow(time / ROUND_SECONDS, 0.75));
}

/** How fast a paper slides when it is dealt at this moment of the round. */
export function paperSpeed(time: number): number {
  return mix(2.6, 5.3, time / ROUND_SECONDS);
}

export function multiplierFor(streak: number): number {
  let multiplier = 1;
  for (const step of STREAK_STEPS) if (streak >= step) multiplier += 1;
  return multiplier;
}

interface Rank { from: number; name: string }

const RANKS: readonly Rank[] = [
  { from: 0, name: 'Intern' },
  { from: 1200, name: 'Junior Crumb Analyst' },
  { from: 4000, name: 'Middle Pigeonment' },
  { from: 7500, name: 'Vice Pigeon' },
  { from: 11000, name: 'Chief Eggsecutive' },
  { from: 14500, name: 'Supreme Coo' },
];

export function rankFor(score: number): string {
  let name = RANKS[0].name;
  for (const rank of RANKS) if (score >= rank.from) name = rank.name;
  return name;
}
