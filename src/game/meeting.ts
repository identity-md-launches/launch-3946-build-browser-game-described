// The rules of a board meeting, and nothing about how it looks: papers slide
// up the table, the pigeon pecks them, three that get read end the meeting.
// The view (index.ts) reads this state and the events it reports.
import type { InputState } from '../platform/kit/types';
import {
  ANNUAL_AT, ANNUAL_BONUS, ANNUAL_HUSH, ANNUAL_KNOCK, ANNUAL_PECKS, ANNUAL_SPEED, BEAK_AHEAD, BOW_SECONDS, BREAD_SECONDS, LOOK_SLIDE, MAX_MISSES, PAGE_POINTS, PECK_BUFFER, PECK_RECOVER,
  PIGEON_BACK, PIGEON_FRONT, PIGEON_HOME, PIGEON_SPEED, PIGEON_X, REACH_FAR, REACH_NEAR, REACH_X, READ_Z,
  REPORT_CHANCE, REPORT_FROM, REPORT_KNOCK, ROUND_SECONDS, SPAWN_Z, WHIFF_RECOVER,
  QUARTERS, multiplierFor, paperGap, paperSpeed, quarterAt, rankIndex,
} from './tuning';

export type Stage = 'waiting' | 'meeting' | 'bread' | 'bow' | 'over';

export interface Paper {
  /** Which mesh shows it. */
  slot: number;
  live: boolean;
  /** Which agenda item is printed on it. */
  item: number;
  /** Pecks still needed: 1 for a page, 2 or 3 for a stapled report, many for the annual report. */
  pecks: number;
  report: boolean;
  /** The one as wide as the table. */
  annual: boolean;
  /** Printed this many times its normal size. */
  scale: number;
  x: number;
  z: number;
  fromX: number;
  toX: number;
  speed: number;
  spin: number;
  turn: number;
  /** Counts down after a peck that did not finish a report. */
  knock: number;
}

/** What just happened, for the view and the sound. */
export interface MeetingEvents {
  dealt(paper: Paper): void;
  /** One paper took a peck. */
  pecked(paper: Paper, finished: boolean): void;
  /** One peck in all: everything under the beak was hit at once. */
  struck(strike: Strike): void;
  /** A new quarter has begun, counted from 0. */
  quarter(index: number): void;
  /** The score has reached the next rank. */
  promoted(rank: number): void;
  whiffed(): void;
  read(paper: Paper, misses: number): void;
  raised(multiplier: number): void;
  /** Three papers were read: security is on its way with bread. */
  lured(): void;
  adjourned(): void;
  finished(won: boolean): void;
}

export interface Strike { x: number; z: number; points: number; finished: number; annual: Paper | null }

export const PAPER_SLOTS = 26;
/** Headlines printed for each quarter. */
export const ITEMS_A_QUARTER = 4;

const clamp = (v: number, low: number, high: number): number => Math.min(high, Math.max(low, v));

export class Meeting {
  stage: Stage = 'waiting';
  time = 0;
  stageTime = 0;
  score = 0;
  pecked = 0;
  misses = 0;
  streak = 0;
  bestStreak = 0;
  multiplier = 1;
  /** 0 to 1: how hard the directors clap. */
  applause = 0;
  /** 0 to 1: how wildly the wall chart swings. It only settles when a paper is read. */
  wobble = 0;
  x = 0;
  z = PIGEON_HOME;
  vx = 0;
  vz = 0;
  /** Where the last peck came down. */
  beakX = 0;
  beakZ = PIGEON_HOME + BEAK_AHEAD;
  quarter = 0;
  /** How big the pigeon has got. The beak lands further off and covers more by the same amount. */
  size = 1;
  rank = 0;
  readonly papers: Paper[] = [];

  private dealIn = 0;
  private dealt = 0;
  private lastX = 0;
  private recover = 0;
  private buffer = 0;
  /** The annual report: not yet, on the table, or dealt with one way or the other. */
  private annual: 'due' | 'here' | 'done' = 'due';

  constructor(private events: MeetingEvents, private random: () => number = Math.random) {
    for (let slot = 0; slot < PAPER_SLOTS; slot += 1) {
      this.papers.push({ slot, live: false, item: 0, pecks: 1, report: false, annual: false, scale: 1, x: 0, z: 0, fromX: 0, toX: 0, speed: 0, spin: 0, turn: 0, knock: 0 });
    }
  }

  start(): void {
    this.stage = 'meeting';
    this.time = 0;
    this.stageTime = 0;
    this.score = 0;
    this.pecked = 0;
    this.misses = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.multiplier = 1;
    this.applause = 0;
    this.wobble = 0;
    this.x = 0;
    this.z = PIGEON_HOME;
    this.vx = 0;
    this.vz = 0;
    this.dealIn = 0.25;
    this.dealt = 0;
    this.lastX = 0;
    this.recover = 0;
    this.buffer = 0;
    this.quarter = 0;
    this.size = 1;
    this.rank = 0;
    this.annual = 'due';
    for (const paper of this.papers) paper.live = false;
  }

  update(dt: number, input: InputState): void {
    this.stageTime += dt;
    if (this.stage === 'meeting') {
      this.time = Math.min(ROUND_SECONDS, this.time + dt);
      const quarter = quarterAt(this.time);
      if (quarter !== this.quarter) { this.quarter = quarter; this.events.quarter(quarter); }
      this.size += (QUARTERS[quarter].size - this.size) * Math.min(1, dt * 5);
      this.walk(dt, input);
      this.deal(dt);
      this.slide(dt);
      if (this.stage === 'meeting') this.peck(dt, input);
      if (this.stage === 'meeting' && this.time >= ROUND_SECONDS) {
        this.enter('bow');
        this.applause = 1;
        this.events.adjourned();
      }
    } else if (this.stage === 'bread') {
      if (this.stageTime >= BREAD_SECONDS) { this.enter('over'); this.events.finished(false); }
    } else if (this.stage === 'bow') {
      if (this.stageTime >= BOW_SECONDS) { this.enter('over'); this.events.finished(true); }
    }
  }

  /** The live paper that will be read first, or null. */
  next(): Paper | null {
    let first: Paper | null = null;
    for (const paper of this.papers) if (paper.live && (!first || this.eta(paper) < this.eta(first))) first = paper;
    return first;
  }

  /** How far in front of the feet the beak comes down, at today's size. */
  get beak(): number { return BEAK_AHEAD * this.size; }

  /** Whether a peck would hit something right now. */
  hot(): boolean { return this.papers.some((paper) => this.under(paper)); }

  /** True if a peck now would hit this paper. */
  under(paper: Paper): boolean {
    if (!paper.live || (!paper.annual && Math.abs(paper.x - this.x) > REACH_X * this.size)) return false;
    const ahead = paper.z - this.z - this.beak;
    return ahead <= REACH_FAR * this.size && ahead >= -REACH_NEAR * this.size;
  }

  private eta(paper: Paper): number { return (paper.z - READ_Z) / paper.speed; }

  private enter(stage: Stage): void {
    this.stage = stage;
    this.stageTime = 0;
    this.vx = 0;
    this.vz = 0;
  }

  private walk(dt: number, input: InputState): void {
    // Keys and sticks set a speed; a mouse or a dragging thumb moves the pigeon by hand.
    const ease = 1 - Math.exp(-dt * 18);
    this.vx += (input.move.x * PIGEON_SPEED - this.vx) * ease;
    this.vz += (-input.move.y * PIGEON_SPEED * 0.7 - this.vz) * ease;
    this.x = clamp(this.x + this.vx * dt + input.look.x * LOOK_SLIDE, -PIGEON_X, PIGEON_X);
    this.z = clamp(this.z + this.vz * dt - input.look.y * LOOK_SLIDE * 0.8, PIGEON_BACK, PIGEON_FRONT);
  }

  private deal(dt: number): void {
    if (this.annual === 'due' && this.time >= ANNUAL_AT) {
      this.annual = 'here';
      this.place(0, 0, 'annual');
      return;
    }
    if (this.annual === 'here' || (this.annual === 'due' && this.time >= ANNUAL_AT - ANNUAL_HUSH)) return;
    this.dealIn -= dt;
    if (this.dealIn > 0) return;
    const now = QUARTERS[this.quarter];
    const gap = paperGap(this.time);
    const report = this.time > REPORT_FROM && this.random() < REPORT_CHANCE;
    const many = !report && this.random() < now.shoveChance ? 2 + Math.floor(this.random() * (now.shove - 1)) : 1;
    // The first page comes straight at the beak. After that each lands where the pigeon can get to in time.
    const span = Math.min(PIGEON_X * 2, PIGEON_SPEED * gap * 0.55);
    const low = Math.max(-PIGEON_X, this.lastX - span);
    const high = Math.min(PIGEON_X, this.lastX + span);
    let toX = this.dealt === 0 ? 0 : low + this.random() * (high - low);
    if (this.dealt === 1) toX = this.random() < 0.5 ? -1.4 : 1.4;
    // A shove of several comes as a loose stagger that one well placed peck can take together.
    const side = this.random() < 0.5 ? -1 : 1;
    for (let i = 0; i < many; i += 1) this.place(clamp(toX + (many > 1 ? (i % 2 ? 1 : -1) * side * 0.5 * now.page : 0), -PIGEON_X, PIGEON_X), i * 0.34, report ? 'report' : 'page');
    this.lastX = toX;
    this.dealIn = gap + (report ? 0.3 : 0) + (many - 1) * 0.12;
  }

  /** Puts one paper at the far end, `behind` units back from the usual place. */
  private place(toX: number, behind: number, kind: 'page' | 'report' | 'annual'): void {
    const paper = this.papers.find((p) => !p.live);
    if (!paper) return;
    const loose = kind === 'annual' ? 0 : 1;
    paper.live = true;
    paper.item = this.quarter * ITEMS_A_QUARTER + this.dealt % ITEMS_A_QUARTER;
    paper.report = kind === 'report';
    paper.annual = kind === 'annual';
    paper.scale = kind === 'annual' ? 1 : QUARTERS[this.quarter].page;
    paper.pecks = kind === 'annual' ? ANNUAL_PECKS : kind === 'report' ? (this.quarter >= 3 ? 3 : 2) : 1;
    paper.fromX = toX * 0.45;
    paper.toX = toX;
    paper.x = paper.fromX;
    paper.z = SPAWN_Z + behind;
    paper.speed = kind === 'annual' ? ANNUAL_SPEED : paperSpeed(this.time) * (kind === 'report' ? 0.86 : 1);
    paper.turn = (this.random() - 0.5) * 0.5 * loose;
    paper.spin = (this.random() - 0.5) * 0.35 * loose;
    paper.knock = 0;
    this.dealt += 1;
    this.events.dealt(paper);
  }

  private slide(dt: number): void {
    for (const paper of this.papers) {
      if (!paper.live) continue;
      if (paper.knock > 0) paper.knock -= dt;
      else paper.z -= paper.speed * dt;
      const along = clamp((SPAWN_Z - paper.z) / (SPAWN_Z - PIGEON_HOME), 0, 1);
      paper.x = paper.fromX + (paper.toX - paper.fromX) * along;
      paper.turn += paper.spin * dt;
      if (paper.z > READ_Z) continue;
      paper.live = false;
      if (paper.annual) { this.annual = 'done'; this.dealIn = 0.5; }
      this.misses += 1;
      this.streak = 0;
      this.multiplier = 1;
      this.applause *= 0.35;
      this.wobble *= 0.5;
      this.events.read(paper, this.misses);
      if (this.misses >= MAX_MISSES) {
        this.enter('bread');
        this.applause = 0;
        this.events.lured();
        return;
      }
    }
  }

  private peck(dt: number, input: InputState): void {
    this.recover -= dt;
    this.buffer -= dt;
    // Space, A on a controller, works as well as the named button. Holding either keeps pecking.
    if (input.pressed('primary') || input.pressed('jump')) this.buffer = PECK_BUFFER;
    const wanted = this.buffer > 0 || input.held('primary') || input.held('jump');
    if (!wanted || this.recover > 0) return;
    const hit = this.papers.filter((paper) => this.under(paper));
    this.beakX = this.x;
    this.beakZ = this.z + this.beak;
    if (!hit.length) {
      if (this.buffer > 0 && this.buffer - dt > 0 && this.soon()) return;
      this.buffer = 0;
      this.recover = WHIFF_RECOVER;
      this.events.whiffed();
      return;
    }
    this.buffer = 0;
    this.recover = PECK_RECOVER;
    const strike: Strike = { x: this.beakX, z: this.beakZ, points: 0, finished: 0, annual: null };
    for (const paper of hit) {
      paper.pecks -= 1;
      const finished = paper.pecks <= 0;
      let worth = 1;
      if (paper.annual) worth = finished ? ANNUAL_BONUS : 0.5;
      else if (paper.report && finished) worth = 2;
      strike.points += PAGE_POINTS * this.multiplier * worth;
      if (paper.annual) strike.annual = paper;
      if (finished) {
        paper.live = false;
        strike.finished += 1;
        this.pecked += 1;
        this.streak += 1;
        if (paper.annual) { this.annual = 'done'; this.dealIn = 0.35; }
      } else {
        paper.z = Math.min(SPAWN_Z, paper.z + (paper.annual ? ANNUAL_KNOCK : REPORT_KNOCK * 0.5));
        paper.knock = paper.annual ? 0.04 : 0.1;
      }
      this.events.pecked(paper, finished);
    }
    if (hit.length === 1 && !hit[0].annual) { strike.x = hit[0].x; strike.z = hit[0].z; }
    this.score += strike.points;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.applause = Math.min(1, this.applause + 0.045 + 0.02 * (1 - this.applause));
    this.wobble = Math.min(1, this.wobble + 0.035);
    this.events.struck(strike);
    const multiplier = multiplierFor(this.streak);
    if (multiplier > this.multiplier) { this.multiplier = multiplier; this.events.raised(multiplier); }
    const rank = rankIndex(this.score);
    if (rank > this.rank) { this.rank = rank; this.events.promoted(rank); }
  }

  /** True when a paper is about to slide into reach, so an early press waits for it. */
  private soon(): boolean {
    const edge = this.z + this.beak + REACH_FAR * this.size;
    return this.papers.some((p) => p.live && (p.annual || Math.abs(p.x - this.x) <= REACH_X * this.size) && p.z > edge && p.z < edge + p.speed * PECK_BUFFER);
  }
}
