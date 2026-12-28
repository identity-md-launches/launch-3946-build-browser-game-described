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
/** Papers in a row needed for x2, x3 and so on. */
export const STREAK_STEPS: readonly number[] = [4, 9, 15, 22, 30, 40];

export const BREAD_SECONDS = 2.7;
export const BOW_SECONDS = 1.9;

/**
 * The financial year of one round. Nothing new to learn in any of them: the
 * same peck, on a bigger bird, against more and bigger paper.
 */
export interface Quarter {
  from: number;
  /** Shouted as it begins. */
  caption: string;
  /** What a director says about it, noticing nothing. */
  remark: string;
  /** How big the pigeon is. Its beak reaches further by the same amount. */
  size: number;
  hats: number;
  /** How big a page is. */
  page: number;
  /** Most papers in one shove, and how likely a shove is more than one. */
  shove: number;
  shoveChance: number;
}

export const QUARTERS: readonly Quarter[] = [
  { from: 0, caption: 'Q1: ACT NORMAL', remark: '"Good morning, boss."', size: 1, hats: 0, page: 1, shove: 1, shoveChance: 0 },
  { from: 8, caption: 'Q2: BIGGER BIRD', remark: '"Has the CEO been to the gym?"', size: 1.17, hats: 1, page: 1.1, shove: 2, shoveChance: 0.35 },
  { from: 16, caption: 'Q3: MORE HATS', remark: '"Two hats. Twice the leadership."', size: 1.34, hats: 2, page: 1.2, shove: 2, shoveChance: 0.6 },
  { from: 24, caption: 'Q4: LINE GO UP', remark: '"The building is taking off. Bullish."', size: 1.52, hats: 3, page: 1.3, shove: 3, shoveChance: 0.75 },
  { from: 31.5, caption: 'Q5 IS NOT REAL', remark: '"We are in space. Great quarter."', size: 1.72, hats: 5, page: 1.4, shove: 4, shoveChance: 0.9 },
];

export function quarterAt(time: number): number {
  let now = 0;
  QUARTERS.forEach((quarter, i) => { if (time >= quarter.from) now = i; });
  return now;
}

/** The last paper of the year is as wide as the table. The table is cleared for it first. */
export const ANNUAL_AT = 33.4;
export const ANNUAL_HUSH = 1.1;
export const ANNUAL_PECKS = 18;
export const ANNUAL_SPEED = 2.5;
export const ANNUAL_KNOCK = 0.4;
export const ANNUAL_BONUS = 10;

const mix = (a: number, b: number, t: number): number => a + (b - a) * Math.min(1, Math.max(0, t));

/** Seconds between shoves at this moment of the round. */
export function paperGap(time: number): number {
  return mix(1.4, 0.52, Math.pow(time / ROUND_SECONDS, 0.75));
}

/** How fast a paper slides when it is dealt at this moment of the round. */
export function paperSpeed(time: number): number {
  return mix(3, 6.4, time / ROUND_SECONDS);
}

export function multiplierFor(streak: number): number {
  let multiplier = 1;
  for (const step of STREAK_STEPS) if (streak >= step) multiplier += 1;
  return multiplier;
}

export interface Rank {
  from: number;
  name: string;
  /** What the board says about it when the round is won. */
  verdict: string;
}

export const RANKS: readonly Rank[] = [
  { from: 0, name: 'Intern', verdict: 'You kept the chair and got a lanyard. Nobody noticed you are a pigeon.' },
  { from: 1500, name: 'Crumb Analyst', verdict: 'The board loved your report on crumbs. Nobody asked why you ate it.' },
  { from: 5000, name: 'Middle Pigeonment', verdict: 'You ate the agenda and called it a strategy. Everybody clapped.' },
  { from: 14000, name: 'Vice Pigeon', verdict: 'They gave you a corner office. You asked for a ledge.' },
  { from: 31000, name: 'Chief Eggsecutive', verdict: 'A standing ovation in zero gravity. Still nobody has noticed the beak.' },
  { from: 41500, name: 'Supreme Coo', verdict: 'They are building your statue. You already know what you will do to it.' },
];

/** Where a score stands in RANKS. */
export function rankIndex(score: number): number {
  let at = 0;
  RANKS.forEach((rank, i) => { if (score >= rank.from) at = i; });
  return at;
}
