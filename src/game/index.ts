// Pigeon CEO. A pigeon in a tie chairs a board meeting and nobody has noticed.
// Peck the agenda papers before a human reads one. Three read and security
// throws bread, which no pigeon has ever resisted.
//
// This file joins the parts: the rules are in meeting.ts, the numbers in
// tuning.ts, the room in room.ts, the cast in pigeon.ts, directors.ts and
// guard.ts, the chart in chart.ts, the big words in overlay.ts and every sound
// in audio.ts. The joke is one peck; what grows is everything around it.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { buildChart } from './chart';
import { Confetti } from './confetti';
import { buildBoard } from './directors';
import { BREAD_SPOT, buildGuard } from './guard';
import { Impact } from './impact';
import { openShop } from './materials';
import { Meeting } from './meeting';
import { Overlay } from './overlay';
import { buildPapers } from './papers';
import { buildPigeon } from './pigeon';
import { buildRoom, CHART, DOOR_X, WALL_Z } from './room';
import { ANNUAL_PECKS, BEAK_AHEAD, MAX_MISSES, PIGEON_HOME, PIGEON_SPEED, QUARTERS, RANKS, ROUND_SECONDS, TABLE_Y } from './tuning';

const YES: readonly string[] = ['DENIED!', 'SHREDDED!', 'NEXT ITEM!', 'NO COMMENT!', 'OVERRULED!', 'COO!', 'FILED!', 'REJECTED!'];
const PRAISE: readonly string[] = ['"Not one word. Genius."', '"Such vision."', '"Finally, a leader."', '"Bold. Very bold."', '"The silence says it all."', '"Give this CEO a raise."'];
/** For one peck that takes several papers. */
const COMBOS: readonly string[] = ['', '', 'DOUBLE PECK!', 'TRIPLE PECK!', 'MEGA PECK!', 'ILLEGAL PECK!'];
const DOUBT: readonly string[] = ['"Hang on. This says the CEO is a bird."', '"Is that... a beak? Get security."', '"Pigeon! Throw the bread!"'];
/** For a peck that hits nothing but furniture. */
const WOOD: readonly string[] = ['TOK!', 'THAT IS A TABLE!', 'JUST WOOD!', 'MISSED!'];
const SHREDS: readonly number[] = [0xffffff, 0xf6f1e2, 0xffffff, 0xcdd6e4];
const MONEY: readonly number[] = [0x4fae5a, 0x6cc676, 0x3b8f49, 0xe9f5d8];
const YELLOW_SHREDS: readonly number[] = [0xffcf4a, 0xffffff, 0xffe27a, 0xc4321f];

/** Peck words start this far from the middle of the pigeon, times its size: just clear of a wing. */
const BESIDE = 0.95;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
  kit.renderer.toneMappingExposure = 1.04;

  const shop = openShop(kit);
  const room = buildRoom(kit, scene, shop);
  const chart = buildChart(kit, scene, shop, CHART.x, CHART.y, WALL_Z + 0.2);
  const guard = buildGuard(kit, scene, shop, DOOR_X, WALL_Z);
  const board = buildBoard(scene, shop);
  const papers = buildPapers(kit, scene, shop);
  const pigeon = buildPigeon(kit, shop);
  scene.add(pigeon.group);
  const confetti = new Confetti(kit, 460);
  scene.add(confetti.mesh);
  const impact = new Impact(kit, scene);
  const overlay = new Overlay(kit, camera);
  const sound = createSound(kit);

  let shake = 0;
  let lastSecond = 0;
  let praiseAt = 0;
  let landed = false;
  let nibble = 0;
  let cooAt = 3;
  let hop = 0;
  let clock = 0;
  let punch = 0;
  let mania = 0;
  let rankShown = -1;
  let clapIn = 0;
  let paces = 0;
  /** Where the pigeon was a frame ago, and how fast that makes it: a mouse or a thumb moves it without a speed of its own. */
  const was = { x: 0, z: PIGEON_HOME, vx: 0, vz: 0 };

  /** A line from a director: the words from the kit, the voice from the trombone. */
  const remark = (line: string, seconds: number) => { kit.hud.say(line, seconds); sound.mumble(line); };

  /** Shouts next to the pigeon, on the emptier side, so its face and the next paper stay in view. */
  let wordSide = 1;
  const beside = (text: string, colour: string, size: number, life: number) => {
    wordSide = meeting.x > 0 ? -1 : 1;
    overlay.shout(text, meeting.x + wordSide * BESIDE * meeting.size, TABLE_Y + 0.75 * meeting.size, meeting.z + 0.4, colour, size, life, 'peck', wordSide);
  };

  const meeting: Meeting = new Meeting({
    dealt(paper) {
      papers.show(paper);
      if (!paper.annual) return;
      sound.looms();
      overlay.banner('PECK IT TO BITS!', '#ff6a55', 1.8, true);
      remark('"At last. The annual report."', 2.6);
    },
    pecked(paper, finished) {
      const scraps = paper.annual || paper.report ? YELLOW_SHREDS : SHREDS;
      if (paper.annual) confetti.burst(meeting.beakX, TABLE_Y + 0.5, meeting.beakZ, finished ? 120 : 14, finished ? 9 : 6, scraps);
      else if (!finished) confetti.burst(paper.x, TABLE_Y, paper.z, 6, 3, scraps);
      else confetti.burst(paper.x, TABLE_Y, paper.z, paper.report ? 30 : 16, (paper.report ? 5.5 : 4.2) * (0.8 + meeting.size * 0.2), scraps);
    },
    struck(strike) {
      const { finished, points, annual } = strike;
      const { quarter, size } = meeting;
      const calm = kit.reducedMotion;
      pigeon.peck();
      impact.hit(strike.x, strike.z, size * (finished > 1 || annual ? 1.5 : 1), finished ? 0xffe9a8 : 0xffc04a, 7 + quarter * 2 + finished * 2);
      chart.knock(meeting.wobble, quarter);
      sound.boing(meeting.wobble);
      room.thump(0.7 + quarter * 0.16 + (finished > 1 || annual ? 0.4 : 0));
      if (!calm) {
        shake = Math.max(shake, 0.06 + quarter * 0.02 + (finished > 1 || annual ? 0.1 : 0));
        punch = Math.min(1, punch + 0.25 + quarter * 0.1 + (finished > 1 ? 0.3 : 0));
      }
      if (annual) {
        if (finished) {
          sound.burst();
          sound.coo(true, size);
          if (!calm) shake = 0.4;
          overlay.banner('REPORT DESTROYED!', '#ffffff', 1.4, true);
          remark('"I was not going to read it anyway."', 2.4);
        } else {
          sound.peck(ANNUAL_PECKS - annual.pecks, true);
          wordSide = meeting.x > 0 ? -1 : 1;
          overlay.shout(String(annual.pecks), meeting.x + wordSide * BESIDE * meeting.size, TABLE_Y + 1.6, meeting.z + 1, '#ffffff', 1.3 + (1 - annual.pecks / ANNUAL_PECKS) * 0.9, 0.3, 'peck', wordSide);
        }
        return;
      }
      if (!finished) { sound.thud(); beside('AGAIN!', '#ffe14a', 0.95, 0.45); return; }
      sound.peck(meeting.streak, points >= meeting.multiplier * 200);
      if (finished > 1) {
        sound.combo(finished);
        beside(COMBOS[Math.min(COMBOS.length - 1, finished)], '#8ff0c8', 1.2 + finished * 0.12, 0.8);
      } else {
        const coos = meeting.pecked % 6 === 0;
        beside(coos ? 'COO!!' : meeting.pecked % 2 ? YES[Math.floor(Math.random() * YES.length)] : `+${points}`, coos ? '#8ff0c8' : '#ffffff', (coos ? 1.25 : 0.95) + quarter * 0.08, 0.6);
      }
      // By the fourth quarter the board is throwing money.
      if (quarter >= 3) for (const side of [-3.3, 3.3]) confetti.burst(side, TABLE_Y + 1.6, -4 + Math.random() * 5, 5, 6, MONEY);
      if (meeting.pecked % 6 === 0) sound.coo(false, size);
      if (meeting.time > praiseAt && meeting.pecked > 3) {
        praiseAt = meeting.time + 7;
        remark(PRAISE[Math.floor(Math.random() * PRAISE.length)], 2.4);
      }
    },
    quarter(index) {
      overlay.banner(QUARTERS[index].caption, '#ffe14a', 1.7, true);
      remark(QUARTERS[index].remark, 2.8);
      room.thump(1.4);
      praiseAt = meeting.time + 5;
      sound.quarter(index);
      sound.coo(true, QUARTERS[index].size);
      confetti.burst(meeting.x, TABLE_Y + 1.5, meeting.z, 40, 7);
      impact.hit(meeting.x, meeting.z, 2.6, 0xffe14a, 22);
      if (!kit.reducedMotion) { shake = 0.3; punch = 1; }
    },
    promoted(rank) {
      sound.promote();
      overlay.banner(`${RANKS[rank].name.toUpperCase()}!`, '#8ff0c8', 1.3, false, 0.8);
    },
    whiffed() { pigeon.peck(); sound.whiff(); room.thump(0.45); beside(WOOD[Math.floor(Math.random() * WOOD.length)], '#c9d3e0', 0.8, 0.45); impact.hit(meeting.beakX, meeting.beakZ, 0.55 * meeting.size, 0x8c98a8, 0); },
    read(paper, misses) {
      const at = board.read(paper.toX);
      papers.lift(paper, at);
      sound.gasp();
      sound.door();
      room.alarm();
      room.thump(0.9);
      guard.alert(misses);
      if (!kit.reducedMotion) shake = 0.22;
      if (misses >= MAX_MISSES) { overlay.clear(); overlay.banner('IT IS A PIGEON!', '#ff6a55', 1.2, true); }
      else overlay.shout(misses === 1 ? 'THEY READ IT!' : 'LAST CHANCE!', at.x * 0.8, at.y + 1.1, at.z, '#ff6a55', 1.25, 1.5);
      remark(DOUBT[Math.min(DOUBT.length, misses) - 1], 2.6);
      praiseAt = meeting.time + 4;
    },
    raised(multiplier) {
      sound.raise(multiplier);
      overlay.banner(`APPLAUSE x${multiplier}`, '#ffffff', 0.95, false, 0.62);
    },
    lured() { guard.throwBread(meeting.size, meeting.quarter + 1); sound.whoosh(); landed = false; },
    adjourned() {
      sound.gavel();
      sound.fanfare();
      sound.coo(true, meeting.size);
      chart.drop();
      for (const paper of meeting.papers) if (paper.live) { paper.live = false; confetti.burst(paper.x, TABLE_Y, paper.z, 10, 4, SHREDS); }
      for (const x of [-1.8, 0, 1.8]) confetti.burst(x, TABLE_Y + 0.6, -3, 55, 8);
      overlay.banner('MEETING ADJOURNED!', '#ffe14a', 1.8, true);
    },
    finished(won) {
      overlay.clear();
      const rank = RANKS[meeting.rank].name;
      const next = meeting.rank + 1 < RANKS.length ? RANKS[meeting.rank + 1] : null;
      kit.end({
        won,
        title: won ? rank : `Former ${rank}`,
        reason: won
          ? RANKS[meeting.rank].verdict
          : 'Three papers got read. Security threw bread, and you are only a pigeon.',
        results: [
          { label: 'Papers pecked', value: String(meeting.pecked) },
          { label: 'Best streak', value: String(meeting.bestStreak) },
          { label: 'Papers read', value: `${meeting.misses} of ${MAX_MISSES}` },
          { label: 'Time in charge', value: `${Math.floor(meeting.time)} s` },
          ...(next ? [{ label: `To ${next.name}`, value: `+${next.from - meeting.score}` }] : []),
        ],
      });
    },
  });

  const readouts = (device: InputState['device']) => {
    const { hud } = kit;
    const left = Math.ceil(ROUND_SECONDS - meeting.time);
    hud.counter('score', 'Score', String(meeting.score));
    hud.counter('time', 'Time', `${left}`);
    hud.counter('applause', 'Applause', `x${meeting.multiplier}`);
    hud.meter('disguise', 'Disguise', 1 - meeting.misses / MAX_MISSES);
    const how = device === 'touch' ? 'Slide to move. Tap Peck.' : device === 'gamepad' ? 'Move: left stick. Peck: A.' : 'Move: mouse or A D. Peck: click or Space.';
    hud.objective(meeting.time < 6 ? how : 'Let no human read a paper');
    // The way to the next rank. The kit writes a meter's label once, so a new rank is a new meter.
    const next = meeting.rank + 1 < RANKS.length ? RANKS[meeting.rank + 1] : null;
    if (rankShown !== meeting.rank) { rankShown = meeting.rank; hud.meter('rank', '', null); }
    const from = RANKS[meeting.rank].from;
    hud.meter('rank', next ? `Next: ${next.name}` : 'Supreme Coo', next ? (meeting.score - from) / (next.from - from) : 1);
    if (left <= 5 && left !== lastSecond && meeting.stage === 'meeting') sound.tick();
    lastSecond = left;
  };

  /** Everything that moves whether or not a round is on. */
  const animate = (dt: number, playing: boolean) => {
    clock += dt;
    const { stage } = meeting;
    const shocked = stage === 'bread' || (stage === 'over' && meeting.misses >= MAX_MISSES);
    // How far things have got, 0 to 4. It runs on behind the end screen and settles for the title.
    mania += ((stage === 'waiting' ? 0 : meeting.quarter) - mania) * Math.min(1, dt * 3);
    const cheering = stage === 'bow' || (stage === 'over' && !shocked);
    let { x, z } = meeting; // the strut and the dash for bread below move the pigeon after play has stopped
    const spot = guard.landed();
    if (shocked && spot) {
      if (!landed) { landed = true; sound.bread(); confetti.burst(spot.x, TABLE_Y, spot.z, 14 + meeting.quarter * 12, 3.5 + meeting.quarter, [0xffe3a8, 0xa8642a]); overlay.banner('BREAD!!', '#ffd98a', 1.4, true); }
      // It runs to the slice and eats. There was never any other ending.
      const toX = BREAD_SPOT[0] - meeting.x;
      const toZ = BREAD_SPOT[1] - BEAK_AHEAD * meeting.size - 0.15 - meeting.z;
      const left = Math.hypot(toX, toZ);
      if (left > 0.05) {
        const go = Math.min(left, dt * 9) / left;
        meeting.x += toX * go;
        meeting.z += toZ * go;
        x = meeting.x;
        z = meeting.z;
      } else {
        nibble -= dt;
        if (nibble <= 0) { nibble = 0.24; pigeon.peck(); confetti.burst(spot.x, TABLE_Y, spot.z, 3, 2.2, [0xffe3a8]); }
      }
    }
    if (cheering) {
      // A strut back to the middle for the ovation.
      const go = Math.min(1, dt * 4);
      meeting.x -= meeting.x * go;
      meeting.z += (PIGEON_HOME - meeting.z) * go;
      x = meeting.x;
      z = meeting.z;
    }
    if (dt > 0) {
      const settle = 1 - Math.exp(-dt * 20);
      was.vx += (Math.max(-12, Math.min(12, (x - was.x) / dt)) - was.vx) * settle;
      was.vz += (Math.max(-12, Math.min(12, (z - was.z) / dt)) - was.vz) * settle;
      was.x = x;
      was.z = z;
      if (playing) paces += Math.min(9, Math.hypot(was.vx, was.vz)) * dt * 1.7;
      if (paces >= 0.5) { paces = 0; sound.step(); }
    }
    const { vx, vz } = was;
    if (playing) {
      overlay.carry('peck', x + wordSide * BESIDE * meeting.size, z + 0.4);
      // The clapping has a caption as well, bigger and quicker as it gets out of hand.
      clapIn -= dt;
      const loud = cheering ? 1 : meeting.applause;
      if (clapIn <= 0 && loud > 0.2 && !shocked) {
        clapIn = 1.15 - loud * 0.8;
        // From the far side of the table when the pigeon is near one edge, so the word never lands on it.
        const at = board.clapper(Math.abs(meeting.x) > 0.5 ? -Math.sign(meeting.x) : 0);
        overlay.shout(cheering ? 'BRAVO!' : meeting.quarter >= 3 && Math.random() < 0.3 ? 'WOOO!' : 'CLAP!', at.x, at.y, at.z, '#ffe9b8', 0.62 + loud * 0.2, 0.42, at.x < 0 ? 'clap left' : 'clap right');
      }
    }
    hop = cheering ? Math.abs(Math.sin(clock * 7)) * 0.35 : 0;
    pigeon.update(dt, { x, y: TABLE_Y + hop, z, vx, vz, pride: cheering ? 1 : meeting.applause, smitten: shocked, size: meeting.size, hats: QUARTERS[meeting.quarter].hats, shades: meeting.quarter >= 3 });
    board.update(dt, { applause: stage === 'waiting' ? 0.12 : cheering ? 1 : meeting.applause, mania, lookX: x, lookZ: z + 0.3, standing: cheering, shocked });
    chart.update(dt, stage === 'waiting' ? 0.12 : meeting.wobble, meeting.quarter);
    guard.update(dt);
    room.update(dt, mania);
    confetti.update(dt);
    impact.update(dt);
    const hot = meeting.hot();
    papers.update(dt, meeting.papers, { x: meeting.x, z: meeting.z + meeting.beak, size: meeting.size, hot, visible: playing && stage === 'meeting' });
    if (cheering && Math.random() < dt * 5) confetti.burst((Math.random() - 0.5) * 5, TABLE_Y + 3.6, -4 + Math.random() * 3, 7, 2.5);
    sound.update({
      progress: stage === 'waiting' ? 0 : meeting.time / ROUND_SECONDS,
      quarter: stage === 'waiting' ? 0 : meeting.quarter,
      applause: shocked ? 0 : cheering ? (playing ? 1 : 0.45) : stage === 'waiting' ? 0.05 : meeting.applause * 0.85 + 0.05,
      music: shocked && playing ? 'off' : playing && stage === 'meeting' ? 'full' : 'soft',
    });

    shake = Math.max(0, shake - dt * 0.7);
    punch = Math.max(0, punch - dt * 5);
    // The camera gives ground as the bird grows, and leans in with every peck.
    const crowd = meeting.size - 1;
    camera.fov = lens + crowd * 9 - punch * 1.3;
    camera.updateProjectionMatrix();
    camera.position.copy(seat);
    camera.position.y += crowd * 1.4;
    if (shake > 0) { camera.position.x += Math.sin(clock * 71) * shake * 0.5; camera.position.y += Math.sin(clock * 57) * shake * 0.4; }
    look.copy(aim);
    look.y += crowd * 0.9;
    camera.lookAt(look);
    // Behind a menu the view turns so the pigeon stands clear of the kit's panel.
    menu += ((playing ? 0 : 1) - menu) * (kit.reducedMotion ? 1 : 1 - Math.exp(-dt * 7));
    camera.rotateY(menuYaw * menu);
    camera.rotateX(menuPitch * menu);
    // The building has left the ground, and it is not a smooth ride.
    if (!kit.reducedMotion && mania > 2) camera.rotateZ(Math.sin(clock * 1.7) * 0.028 * (mania - 2) * (1 - menu));
  };

  // The camera sits past the foot of the table. A tall view stands further back and
  // higher, so that the table still fits its width and the chart stands over the pigeon.
  const seat = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const look = new THREE.Vector3();
  let lens = 42;
  let menu = 1;
  let menuYaw = 0;
  let menuPitch = 0;
  const frame = (width: number, height: number) => {
    const aspect = width / Math.max(1, height);
    const tall = Math.min(1, Math.max(0, (1.5 - aspect) / 1.04));
    lens = 42 + tall * 20;
    seat.set(0, 6.2 + tall * 2.3, 6 + tall * 0.9);
    aim.set(0, 2.45 + tall * 0.25, -3.6);
    menuPitch = -0.42 * tall;
    menuYaw = (1 - tall) * (height <= 500 ? 0.36 : 0.2);
  };
  frame(16, 9);

  return {
    scene,
    camera,
    start() {
      meeting.start();
      papers.reset();
      board.reset();
      guard.reset();
      chart.reset();
      overlay.clear();
      overlay.banner(QUARTERS[0].caption, '#ffe14a', 1.6, true);
      rankShown = -1;
      punch = 0;
      shake = 0;
      lastSecond = 0;
      praiseAt = 5;
      landed = false;
      nibble = 0;
      clapIn = 0;
      paces = 0;
      was.x = 0;
      was.z = PIGEON_HOME;
      sound.gavel();
      sound.coo(false, 1);
    },
    update(dt, input) {
      meeting.update(dt, input);
      if (meeting.stage === 'over') return;
      readouts(input.device);
      animate(dt, true);
      const next = meeting.stage === 'meeting' && meeting.pecked < 3 ? meeting.next() : null;
      const word = input.device === 'touch' ? 'TAP PECK!' : input.device === 'gamepad' ? 'PRESS A!' : 'CLICK!';
      const hot = next !== null && meeting.under(next);
      const left = Math.ceil(ROUND_SECONDS - meeting.time);
      overlay.draw(dt, next ? { text: hot ? word : 'PECK ME', x: next.x, y: TABLE_Y, z: next.z, hot } : null, meeting.stage === 'meeting' && left <= 5 ? left : 0);
    },
    idle(dt) {
      cooAt -= dt;
      if (cooAt <= 0) { cooAt = 5 + Math.random() * 5; if (meeting.stage === 'waiting') { pigeon.peck(); sound.coo(true, 1); } }
      animate(dt, false);
    },
    snapshot() {
      const next = meeting.stage === 'meeting' ? meeting.next() : null;
      return {
        score: meeting.score,
        progress: meeting.time / ROUND_SECONDS,
        health: Math.max(0, 1 - meeting.misses / MAX_MISSES),
        stats: {
          streak: meeting.streak,
          multiplier: meeting.multiplier,
          applause: Math.round(meeting.applause * 100) / 100,
          wobble: Math.round(meeting.wobble * 100) / 100,
          pecked: meeting.pecked,
          missed: meeting.misses,
          speed: PIGEON_SPEED,
          pigeonX: Math.round(meeting.x * 100) / 100,
          pigeonZ: Math.round(meeting.z * 100) / 100,
          nextPaperX: next ? Math.round(next.toX * 100) / 100 : 0,
          canPeck: meeting.hot() ? 1 : 0,
          quarter: meeting.quarter + 1,
          size: Math.round(meeting.size * 100) / 100,
          rank: meeting.rank + 1,
        },
      };
    },
    resize: frame,
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Pigeon CEO',
  tagline: 'You are a pigeon. Nobody has noticed.',
  briefing: 'Peck the agenda papers before a human reads one. Miss three and security throws bread. Last 40 seconds and get ranked, Intern to Supreme Coo.',
  theme: { accent: '#ffcf3f', ink: '#fff8e6', surface: '#1f3b63' },
  actions: { primary: 'Peck' },
  setup,
};
