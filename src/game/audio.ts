// Lift music, applause and one pigeon, all made from oscillators and noise.
// The music speeds up as the meeting runs, and the clapping follows the pecks.
import type { Kit } from '../platform/kit/types';

export interface SoundState {
  /** 0 to 1 through the round. */
  progress: number;
  applause: number;
  /** 0 to 4. The band goes up a key each quarter and the crowd starts whistling. */
  quarter: number;
  /** Music plays full in a meeting, soft behind the menus, and stops dead for the bread. */
  music: 'full' | 'soft' | 'off';
}

export interface Sound {
  update(state: SoundState): void;
  peck(streak: number, report: boolean): void;
  thud(): void;
  whiff(): void;
  gasp(): void;
  raise(multiplier: number): void;
  tick(): void;
  door(): void;
  whoosh(): void;
  bread(): void;
  /** A bigger bird has a deeper voice. */
  coo(long: boolean, size: number): void;
  quarter(index: number): void;
  promote(): void;
  /** One peck, several papers. */
  combo(count: number): void;
  /** Something as wide as the table has been put on it. */
  looms(): void;
  burst(): void;
  gavel(): void;
  fanfare(): void;
}

const pitch = (note: number): number => 440 * Math.pow(2, (note - 69) / 12);
// A lazy two-five-one, one chord a bar: root, then the three notes the keys play.
const CHORDS: ReadonlyArray<readonly [number, number, number, number]> = [[38, 65, 69, 72], [43, 65, 69, 71], [36, 64, 67, 71], [45, 64, 67, 73]];
const TUNE: ReadonlyArray<readonly number[]> = [[77, 0, 76, 74, 0, 72, 0, 69], [71, 0, 0, 74, 77, 0, 76, 0], [79, 0, 76, 0, 0, 71, 72, 0], [76, 0, 73, 0, 69, 0, 70, 0]];
const STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const music = ctx.createGain();
  music.gain.value = 0;
  music.connect(out);
  const effects = ctx.createGain();
  effects.gain.value = 0.9;
  effects.connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const noiseData = noise.getChannelData(0);
  for (let i = 0; i < noiseData.length; i += 1) noiseData[i] = Math.random() * 2 - 1;

  // Applause: a loop of a few hundred separate claps, each a short burst of ringing noise.
  const crowdSeconds = 2.4;
  const crowd = ctx.createBuffer(2, Math.floor(ctx.sampleRate * crowdSeconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = crowd.getChannelData(channel);
    for (let clap = 0; clap < 150; clap += 1) {
      const start = Math.floor(Math.random() * data.length);
      const pitch = 700 + Math.random() * 1100;
      const loud = 0.25 + Math.random() * 0.6;
      const length = Math.floor(ctx.sampleRate * 0.03);
      for (let i = 0; i < length; i += 1) {
        const t = i / ctx.sampleRate;
        data[(start + i) % data.length] += (Math.random() * 2 - 1) * (0.5 + 0.5 * Math.sin(t * pitch * Math.PI * 2)) * Math.exp(-t * 170) * loud;
      }
    }
  }
  const crowdGain = ctx.createGain();
  crowdGain.gain.value = 0;
  const crowdNode = ctx.createBufferSource();
  crowdNode.buffer = crowd;
  crowdNode.loop = true;
  crowdNode.connect(crowdGain).connect(out);
  crowdNode.start();

  const tone = (into: AudioNode, type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, attack = 0.006) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(into);
    osc.start(start);
    osc.stop(start + length + 0.04);
  };
  const hiss = (into: AudioNode, kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, attack = 0.004, q = 0.9) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    node.connect(filter).connect(gain).connect(into);
    node.start(start, Math.random() * 0.9);
    node.stop(start + length + 0.04);
  };
  /** One syllable of pigeon: a low hoot with a fast throaty flutter on it. */
  const hoot = (start: number, from: number, to: number, length: number, peak: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const throat = ctx.createGain();
    const flutter = ctx.createOscillator();
    const depth = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.linearRampToValueAtTime(to, start + length * 0.5);
    osc.frequency.linearRampToValueAtTime(from * 0.94, start + length);
    flutter.frequency.value = 26;
    depth.gain.value = 0.42;
    throat.gain.value = 0.58;
    flutter.connect(depth).connect(throat.gain);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.04);
    gain.gain.setValueAtTime(peak, start + length * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(throat).connect(gain).connect(effects);
    for (const node of [osc, flutter]) { node.start(start); node.stop(start + length + 0.05); }
  };

  const hz = pitch;
  let key = 0;
  let whistleIn = 1;
  let step = 0;
  let nextAt = 0;
  const playStep = (at: number, beat: number) => {
    const bar = Math.floor(step / 8) % CHORDS.length;
    const place = step % 8;
    const chord = CHORDS[bar];
    const hz = (note: number): number => pitch(note + key);
    if (place === 0 || place === 3 || place === 4) tone(music, 'triangle', hz(chord[0] + (place === 3 ? 7 : 0)), hz(chord[0] + (place === 3 ? 7 : 0)), at, beat * 1.3, 0.34);
    if (place === 1 || place === 4 || place === 6) for (let i = 1; i < 4; i += 1) tone(music, 'sine', hz(chord[i]), hz(chord[i]), at, beat * 1.1, 0.085);
    const note = TUNE[bar][place];
    if (note) tone(music, 'square', hz(note), hz(note), at, beat * 0.9, 0.032, 0.012);
    hiss(music, 'highpass', 6500, 6500, at, 0.05, place % 2 ? 0.035 : 0.075, 0.002);
    if (place === 2 || place === 6) hiss(music, 'bandpass', 1900, 1500, at, 0.09, 0.12, 0.002);
    step += 1;
  };

  return {
    update(state) {
      const now = ctx.currentTime;
      key = state.quarter;
      if (state.quarter >= 2 && state.applause > 0.5 && now > whistleIn) {
        // Somebody at the back has two fingers in their mouth.
        whistleIn = now + (3.4 - state.quarter * 0.6) * (0.6 + Math.random());
        const high = 1500 + Math.random() * 700;
        tone(effects, 'sine', high * 0.7, high, now + 0.02, 0.16, 0.05, 0.03);
        tone(effects, 'sine', high, high * 0.55, now + 0.2, 0.32, 0.06, 0.03);
      }
      music.gain.setTargetAtTime(state.music === 'full' ? 0.5 : state.music === 'soft' ? 0.22 : 0, now, state.music === 'off' ? 0.03 : 0.25);
      crowdGain.gain.setTargetAtTime(Math.pow(state.applause, 1.3) * 0.75, now, 0.08);
      crowdNode.playbackRate.setTargetAtTime(0.85 + state.applause * 0.35 + state.quarter * 0.07, now, 0.2);
      if (nextAt < now - 0.3) nextAt = now + 0.05;
      while (nextAt < now + 0.14) {
        const beat = 60 / (124 + state.progress * 66) / 2;
        if (state.music !== 'off') playStep(nextAt, beat);
        nextAt += beat;
      }
    },
    peck(streak, report) {
      const now = ctx.currentTime + 0.002;
      // Beak on wood, paper torn, and a note that climbs with the streak.
      tone(effects, 'sine', report ? 190 : 260, 70, now, 0.09, 0.55, 0.001);
      hiss(effects, 'highpass', 2200, 5200, now + 0.01, 0.13, 0.3, 0.002);
      const note = hz(65 + STEPS[Math.min(STEPS.length - 1, Math.max(0, streak - 1))]);
      tone(effects, 'triangle', note, note * 1.01, now + 0.02, 0.2, 0.2);
    },
    thud() {
      const now = ctx.currentTime + 0.002;
      tone(effects, 'sine', 150, 60, now, 0.14, 0.6, 0.001);
      hiss(effects, 'lowpass', 900, 300, now, 0.1, 0.4, 0.002);
    },
    whiff() { tone(effects, 'square', 210, 150, ctx.currentTime + 0.002, 0.05, 0.1, 0.001); },
    gasp() {
      const now = ctx.currentTime + 0.002;
      // The band stops to look round, and somebody breathes in.
      tone(effects, 'sawtooth', 330, 92, now, 0.42, 0.17);
      tone(effects, 'sawtooth', 311, 87, now, 0.42, 0.15);
      hiss(effects, 'bandpass', 700, 2600, now + 0.12, 0.45, 0.4, 0.3, 1.6);
    },
    raise(multiplier) {
      const now = ctx.currentTime + 0.03;
      [0, 4, 7, 12].forEach((n, i) => tone(effects, 'square', hz(66 + multiplier * 2 + n), hz(66 + multiplier * 2 + n), now + i * 0.055, 0.16, 0.075));
    },
    tick() { tone(effects, 'square', 1180, 1180, ctx.currentTime + 0.002, 0.06, 0.12, 0.001); },
    door() {
      const now = ctx.currentTime + 0.18;
      tone(effects, 'sawtooth', 95, 240, now, 0.5, 0.055, 0.15);
      tone(effects, 'sine', 90, 45, now + 0.45, 0.2, 0.5, 0.002);
    },
    whoosh() { hiss(effects, 'bandpass', 380, 2100, ctx.currentTime + 0.25, 0.65, 0.5, 0.25, 2); },
    bread() {
      const now = ctx.currentTime + 0.002;
      hiss(effects, 'lowpass', 700, 200, now, 0.2, 0.8, 0.003);
      tone(effects, 'sine', 130, 55, now, 0.2, 0.6, 0.002);
      [0, 0.17, 0.32, 0.46, 0.6].forEach((t) => tone(effects, 'sine', 420, 160, now + 0.45 + t, 0.06, 0.3, 0.001));
    },
    coo(long, size) {
      const now = ctx.currentTime + 0.01;
      const lift = (0.94 + Math.random() * 0.14) / Math.pow(size, 1.1);
      hoot(now, 330 * lift, 370 * lift, 0.2, 0.3);
      hoot(now + 0.2, 390 * lift, 470 * lift, long ? 0.42 : 0.26, 0.42);
      if (long) hoot(now + 0.66, 340 * lift, 350 * lift, 0.3, 0.32);
    },
    quarter(index) {
      const now = ctx.currentTime + 0.01;
      // A slide up into a stab, a step higher every time.
      tone(effects, 'sawtooth', hz(48 + index * 2), hz(60 + index * 2), now, 0.24, 0.12);
      for (const n of [0, 7, 12, 16]) tone(effects, 'sawtooth', hz(60 + index * 2 + n), hz(60 + index * 2 + n), now + 0.24, 0.5, 0.06, 0.01);
      tone(effects, 'sine', 120, 42, now + 0.24, 0.4, 0.7, 0.002);
      hiss(effects, 'highpass', 5200, 3000, now + 0.24, 0.8, 0.22, 0.003);
    },
    promote() {
      const now = ctx.currentTime + 0.05;
      [72, 76, 79, 84].forEach((n, i) => tone(effects, 'triangle', hz(n), hz(n), now + i * 0.07, 0.3, 0.16));
    },
    combo(count) {
      const now = ctx.currentTime + 0.002;
      tone(effects, 'sine', 170, 48, now, 0.22, 0.7, 0.001);
      for (let i = 0; i < count; i += 1) { hiss(effects, 'highpass', 2000 + i * 700, 6000, now + i * 0.045, 0.1, 0.24, 0.002); tone(effects, 'square', hz(76 + i * 5), hz(76 + i * 5), now + i * 0.045, 0.12, 0.05); }
    },
    looms() {
      const now = ctx.currentTime + 0.002;
      for (const [i, n] of [31, 32, 31, 32, 31].entries()) tone(effects, 'sawtooth', hz(n), hz(n), now + i * 0.2, 0.19, 0.2, 0.01);
      tone(effects, 'sine', 70, 34, now, 1.1, 0.6, 0.01);
    },
    burst() {
      const now = ctx.currentTime + 0.002;
      tone(effects, 'sine', 150, 30, now, 0.7, 0.8, 0.001);
      hiss(effects, 'lowpass', 5200, 260, now, 0.8, 0.7, 0.002);
      hiss(effects, 'highpass', 2500, 6500, now + 0.05, 0.6, 0.25, 0.02);
    },
    gavel() { const now = ctx.currentTime + 0.002; for (const t of [0, 0.16]) { tone(effects, 'sine', 230, 80, now + t, 0.13, 0.7, 0.001); hiss(effects, 'lowpass', 2600, 500, now + t, 0.07, 0.5, 0.001); } },
    fanfare() {
      const now = ctx.currentTime + 0.3;
      const line: ReadonlyArray<readonly [number, number, number]> = [[60, 0, 0.16], [64, 0.14, 0.16], [67, 0.28, 0.16], [72, 0.42, 0.9], [76, 0.42, 0.9], [79, 0.42, 0.9]];
      for (const [note, t, length] of line) { tone(effects, 'sawtooth', hz(note), hz(note), now + t, length, 0.1, 0.02); tone(effects, 'square', hz(note - 12), hz(note - 12), now + t, length, 0.05, 0.02); }
    },
  };
}
