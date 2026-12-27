// The rules of a board meeting, and nothing about how it looks: papers slide
// up the table, the pigeon pecks them, three that get read end the meeting.
// The view (boardroom.ts) reads this state and the events it reports.
import type { InputState } from '../platform/kit/types';
import {
  BEAK_AHEAD, BOW_SECONDS, BREAD_SECONDS, LOOK_SLIDE, MAX_MISSES, PAGE_POINTS, PECK_BUFFER, PECK_RECOVER,
  PIGEON_BACK, PIGEON_FRONT, PIGEON_HOME, PIGEON_SPEED, PIGEON_X, REACH_FAR, REACH_NEAR, REACH_X, READ_Z,
  REPORT_CHANCE, REPORT_FROM, REPORT_KNOCK, ROUND_SECONDS, SPAWN_Z, WHIFF_RECOVER,
  multiplierFor, paperGap, paperSpeed,
} from './tuning';

export type Stage = 'waiting' | 'meeting' | 'bread' | 'bow' | 'over';

export interface Paper {
  /** Which mesh shows it. */
  slot: number;
  live: boolean;
  /** Which agenda item is printed on it. */
  item: number;
  /** Pecks still needed: 1 for a page, 2 for a stapled report. */
  pecks: number;
  report: boolean;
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
  pecked(paper: Paper, points: number, finished: boolean): void;
  whiffed(): void;
  read(paper: Paper, misses: number): void;
  raised(multiplier: number): void;
  /** Three papers were read: security is on its way with bread. */
  lured(): void;
  adjourned(): void;
  finished(won: boolean): void;
}

export const PAPER_SLOTS = 14;
export const AGENDA_ITEMS = 12;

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
  readonly papers: Paper[] = [];

  private dealIn = 0;
  private dealt = 0;
  private lastX = 0;
  private recover = 0;
  private buffer = 0;

  constructor(private events: MeetingEvents, private random: () => number = Math.random) {
    for (let slot = 0; slot < PAPER_SLOTS; slot += 1) {
      this.papers.push({ slot, live: false, item: 0, pecks: 1, report: false, x: 0, z: 0, fromX: 0, toX: 0, speed: 0, spin: 0, turn: 0, knock: 0 });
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
    for (const paper of this.papers) paper.live = false;
  }

  update(dt: number, input: InputState): void {
    this.stageTime += dt;
    if (this.stage === 'meeting') {
      this.time = Math.min(ROUND_SECONDS, this.time + dt);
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

  /** The paper a peck would hit right now, or null. */
  inReach(): Paper | null {
    const beakZ = this.z + BEAK_AHEAD;
    let best: Paper | null = null;
    for (const paper of this.papers) {
      if (!paper.live || Math.abs(paper.x - this.x) > REACH_X) continue;
      const ahead = paper.z - beakZ;
      if (ahead > REACH_FAR || ahead < -REACH_NEAR) continue;
      if (!best || paper.z < best.z) best = paper;
    }
    return best;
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
    this.dealIn -= dt;
    if (this.dealIn > 0) return;
    const paper = this.papers.find((p) => !p.live);
    if (!paper) return;
    const gap = paperGap(this.time);
    const report = this.time > REPORT_FROM && this.random() < REPORT_CHANCE;
    // The first page comes straight at the beak. After that each lands where the pigeon can get to in time.
    const span = Math.min(PIGEON_X * 2, PIGEON_SPEED * gap * 0.55);
    const low = Math.max(-PIGEON_X, this.lastX - span);
    const high = Math.min(PIGEON_X, this.lastX + span);
    let toX = this.dealt === 0 ? 0 : low + this.random() * (high - low);
    if (this.dealt === 1) toX = this.random() < 0.5 ? -1.4 : 1.4;
    paper.live = true;
    paper.item = this.dealt % AGENDA_ITEMS;
    paper.report = report;
    paper.pecks = report ? 2 : 1;
    paper.fromX = toX * 0.45;
    paper.toX = toX;
    paper.x = paper.fromX;
    paper.z = SPAWN_Z;
    paper.speed = paperSpeed(this.time) * (report ? 0.86 : 1);
    paper.turn = (this.random() - 0.5) * 0.5;
    paper.spin = (this.random() - 0.5) * 0.35;
    paper.knock = 0;
    this.lastX = toX;
    this.dealt += 1;
    this.dealIn = gap + (report ? 0.3 : 0);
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
    const paper = this.inReach();
    if (!paper) {
      if (this.buffer > 0 && this.buffer - dt > 0 && this.soon()) return;
      this.buffer = 0;
      this.recover = WHIFF_RECOVER;
      this.beakX = this.x;
      this.beakZ = this.z + BEAK_AHEAD;
      this.events.whiffed();
      return;
    }
    this.buffer = 0;
    this.recover = PECK_RECOVER;
    this.beakX = paper.x;
    this.beakZ = paper.z;
    paper.pecks -= 1;
    const finished = paper.pecks <= 0;
    const points = PAGE_POINTS * this.multiplier * (paper.report && finished ? 2 : 1);
    this.score += points;
    if (finished) {
      paper.live = false;
      this.pecked += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
    } else {
      paper.z += REPORT_KNOCK * 0.5;
      paper.knock = 0.1;
    }
    this.applause = Math.min(1, this.applause + 0.045 + 0.02 * (1 - this.applause));
    this.wobble = Math.min(1, this.wobble + 0.035);
    this.events.pecked(paper, points, finished);
    const multiplier = multiplierFor(this.streak);
    if (multiplier > this.multiplier) { this.multiplier = multiplier; this.events.raised(multiplier); }
  }

  /** True when a paper is about to slide into reach, so an early press waits for it. */
  private soon(): boolean {
    const beakZ = this.z + BEAK_AHEAD;
    return this.papers.some((p) => p.live && Math.abs(p.x - this.x) <= REACH_X && p.z - beakZ > REACH_FAR && p.z - beakZ < REACH_FAR + p.speed * PECK_BUFFER);
  }
}
