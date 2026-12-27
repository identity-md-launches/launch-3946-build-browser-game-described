// Pigeon CEO. A pigeon in a tie chairs a board meeting and nobody has noticed.
// Peck the agenda papers before a human reads one. Three read and security
// throws bread, which no pigeon has ever resisted.
//
// This file joins the parts: the rules are in meeting.ts, the numbers in
// tuning.ts, the room in room.ts, the cast in pigeon.ts, directors.ts and
// guard.ts, the chart in chart.ts and every sound in audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { buildChart } from './chart';
import { Confetti } from './confetti';
import { buildBoard } from './directors';
import { BREAD_SPOT, buildGuard } from './guard';
import { openShop } from './materials';
import { Meeting } from './meeting';
import { Overlay } from './overlay';
import { buildPapers } from './papers';
import { buildPigeon } from './pigeon';
import { buildRoom, CHART, DOOR_X, WALL_Z } from './room';
import { BEAK_AHEAD, MAX_MISSES, PIGEON_HOME, PIGEON_SPEED, ROUND_SECONDS, TABLE_Y, rankFor } from './tuning';

const YES: readonly string[] = ['DENIED!', 'SHREDDED!', 'NEXT ITEM!', 'NO COMMENT!', 'OVERRULED!', 'COO!', 'FILED!', 'REJECTED!'];
const PRAISE: readonly string[] = ['"Not one word. Genius."', '"Such vision."', '"Finally, a leader."', '"Bold. Very bold."', '"The silence says it all."', '"Give this CEO a raise."'];
const DOUBT: readonly string[] = ['"Hang on. This says the CEO is a bird."', '"Is that... a beak? Get security."', '"Pigeon! Throw the bread!"'];
const SHREDS: readonly number[] = [0xffffff, 0xf6f1e2, 0xffffff, 0xcdd6e4];
const YELLOW_SHREDS: readonly number[] = [0xffcf4a, 0xffffff, 0xffe27a, 0xc4321f];

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
  kit.renderer.toneMappingExposure = 1.12;

  const shop = openShop(kit);
  const room = buildRoom(kit, scene, shop);
  const chart = buildChart(kit, scene, shop, CHART.x, CHART.y, WALL_Z + 0.2);
  const guard = buildGuard(kit, scene, shop, DOOR_X, WALL_Z);
  const board = buildBoard(scene, shop);
  const papers = buildPapers(kit, scene, shop);
  const pigeon = buildPigeon(kit, shop);
  scene.add(pigeon.group);
  const confetti = new Confetti(kit, kit.quality === 'low' ? 140 : 320);
  scene.add(confetti.mesh);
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

  /** Shouts next to the pigeon, on the emptier side, so its face and the next paper stay in view. */
  const beside = (text: string, colour: string, size: number, life: number) => {
    overlay.shout(text, meeting.x + (meeting.x > 0 ? -1.75 : 1.75), TABLE_Y + 0.75, meeting.z + 0.3, colour, size, life);
  };

  const meeting: Meeting = new Meeting({
    dealt(paper) { papers.show(paper); },
    pecked(paper, points, finished) {
      pigeon.peck();
      if (!finished) {
        sound.thud();
        confetti.burst(paper.x, TABLE_Y, paper.z, 6, 3, YELLOW_SHREDS);
        beside('AGAIN!', '#ffe14a', 0.95, 0.45);
        return;
      }
      sound.peck(meeting.streak, paper.report);
      confetti.burst(paper.x, TABLE_Y, paper.z, paper.report ? 30 : 16, paper.report ? 5.5 : 4.2, paper.report ? YELLOW_SHREDS : SHREDS);
      chart.knock(meeting.wobble);
      if (!kit.reducedMotion) shake = Math.max(shake, paper.report ? 0.16 : 0.07);
      beside(paper.report ? `${YES[1]} +${points}` : meeting.pecked % 2 ? YES[Math.floor(Math.random() * YES.length)] : `+${points}`, '#ffffff', paper.report ? 1.15 : 0.95, 0.7);
      if (meeting.pecked % 6 === 0) sound.coo(false);
      if (meeting.time > praiseAt && meeting.pecked > 3) {
        praiseAt = meeting.time + 7;
        kit.hud.say(PRAISE[Math.floor(Math.random() * PRAISE.length)], 2.4);
      }
    },
    whiffed() { pigeon.peck(); sound.whiff(); },
    read(paper, misses) {
      const at = board.read(paper.toX);
      papers.lift(paper, at);
      sound.gasp();
      sound.door();
      room.alarm();
      guard.alert(misses);
      if (!kit.reducedMotion) shake = 0.22;
      overlay.shout(misses >= MAX_MISSES ? 'IT IS A PIGEON!' : 'THEY READ IT!', at.x * 0.8, at.y + 1.1, at.z, '#ff6a55', 1.1, 1.5);
      kit.hud.say(DOUBT[Math.min(DOUBT.length, misses) - 1], 2.6);
      praiseAt = meeting.time + 4;
    },
    raised(multiplier) {
      sound.raise(multiplier);
      overlay.shout(`APPLAUSE x${multiplier}`, 0, TABLE_Y + 3.3, -3.3, '#ffe14a', 1.25, 1.1);
    },
    lured() { guard.throwBread(); sound.whoosh(); landed = false; },
    adjourned() {
      sound.gavel();
      sound.fanfare();
      sound.coo(true);
      chart.drop();
      for (const paper of meeting.papers) if (paper.live) { paper.live = false; confetti.burst(paper.x, TABLE_Y, paper.z, 10, 4, SHREDS); }
      for (const x of [-1.8, 0, 1.8]) confetti.burst(x, TABLE_Y + 0.6, -3, 55, 8);
      overlay.shout('MEETING ADJOURNED!', 0, TABLE_Y + 2.9, -3.3, '#ffe14a', 1.35, 1.6);
    },
    finished(won) {
      overlay.clear();
      const rank = rankFor(meeting.score);
      kit.end({
        won,
        title: won ? rank : `Former ${rank}`,
        reason: won
          ? 'The board gave you a standing ovation. Nobody noticed you are a pigeon.'
          : 'Three papers got read. Security threw bread, and you are only a pigeon.',
        results: [
          { label: 'Papers pecked', value: String(meeting.pecked) },
          { label: 'Best streak', value: String(meeting.bestStreak) },
          { label: 'Papers read', value: `${meeting.misses} of ${MAX_MISSES}` },
          { label: 'Time in charge', value: `${Math.floor(meeting.time)} s` },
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
    if (left <= 5 && left !== lastSecond && meeting.stage === 'meeting') sound.tick();
    lastSecond = left;
  };

  /** Everything that moves whether or not a round is on. */
  const animate = (dt: number, playing: boolean) => {
    clock += dt;
    const { stage } = meeting;
    const shocked = stage === 'bread' || (stage === 'over' && meeting.misses >= MAX_MISSES);
    const cheering = stage === 'bow' || (stage === 'over' && !shocked);
    let { x, z, vx, vz } = meeting; // the strut and the dash for bread below move the pigeon after play has stopped
    const spot = guard.landed();
    if (shocked && spot) {
      if (!landed) { landed = true; sound.bread(); confetti.burst(spot.x, TABLE_Y, spot.z, 14, 3.5, [0xffe3a8, 0xa8642a]); overlay.shout('BREAD!!', spot.x - 2.1, TABLE_Y + 0.6, spot.z + 1, '#ffd98a', 1.7, 1.3); }
      // It runs to the slice and eats. There was never any other ending.
      const toX = BREAD_SPOT[0] - meeting.x;
      const toZ = BREAD_SPOT[1] - BEAK_AHEAD - 0.15 - meeting.z;
      const left = Math.hypot(toX, toZ);
      if (left > 0.05) {
        const go = Math.min(left, dt * 9) / left;
        meeting.x += toX * go;
        meeting.z += toZ * go;
        x = meeting.x;
        z = meeting.z;
        vx = toX * 3;
        vz = toZ * 3;
      } else {
        nibble -= dt;
        if (nibble <= 0) { nibble = 0.24; pigeon.peck(); confetti.burst(spot.x, TABLE_Y, spot.z, 3, 2.2, [0xffe3a8]); }
      }
    }
    if (cheering) {
      // A strut back to the middle for the ovation.
      const go = Math.min(1, dt * 4);
      vx = -meeting.x * 3;
      meeting.x -= meeting.x * go;
      meeting.z += (PIGEON_HOME - meeting.z) * go;
      x = meeting.x;
      z = meeting.z;
    }
    hop = cheering ? Math.abs(Math.sin(clock * 7)) * 0.35 : 0;
    pigeon.update(dt, { x, y: TABLE_Y + hop, z, vx, vz, pride: cheering ? 1 : meeting.applause, smitten: shocked });
    board.update(dt, { applause: stage === 'waiting' ? 0.12 : cheering ? 1 : meeting.applause, lookX: x, lookZ: z + 0.3, standing: cheering, shocked });
    chart.update(dt, stage === 'waiting' ? 0.12 : meeting.wobble);
    guard.update(dt);
    room.update(dt);
    confetti.update(dt);
    const hot = meeting.inReach() !== null;
    papers.update(dt, meeting.papers, { x: meeting.x, z: meeting.z + BEAK_AHEAD, hot, visible: playing && stage === 'meeting' });
    if (cheering && Math.random() < dt * 5) confetti.burst((Math.random() - 0.5) * 5, TABLE_Y + 3.6, -4 + Math.random() * 3, 7, 2.5);
    sound.update({
      progress: stage === 'waiting' ? 0 : meeting.time / ROUND_SECONDS,
      applause: shocked ? 0 : cheering ? (playing ? 1 : 0.45) : stage === 'waiting' ? 0.05 : meeting.applause * 0.85 + 0.05,
      music: shocked && playing ? 'off' : playing && stage === 'meeting' ? 'full' : 'soft',
    });

    shake = Math.max(0, shake - dt * 0.7);
    camera.position.copy(seat);
    if (shake > 0) { camera.position.x += Math.sin(clock * 71) * shake * 0.5; camera.position.y += Math.sin(clock * 57) * shake * 0.4; }
    camera.lookAt(aim);
    // Behind a menu the view turns so the pigeon stands clear of the kit's panel.
    menu += ((playing ? 0 : 1) - menu) * (kit.reducedMotion ? 1 : 1 - Math.exp(-dt * 7));
    camera.rotateY(menuYaw * menu);
    camera.rotateX(menuPitch * menu);
  };

  // The camera sits past the foot of the table. A tall view stands further back and
  // higher, so that the table still fits its width and the chart stands over the pigeon.
  const seat = new THREE.Vector3();
  const aim = new THREE.Vector3();
  let menu = 1;
  let menuYaw = 0;
  let menuPitch = 0;
  const frame = (width: number, height: number) => {
    const aspect = width / Math.max(1, height);
    const tall = Math.min(1, Math.max(0, (1.5 - aspect) / 1.04));
    camera.fov = 42 + tall * 20;
    seat.set(0, 6.2 + tall * 2.3, 6 + tall * 0.9);
    aim.set(0, 2.45 + tall * 0.25, -3.6);
    menuPitch = -0.42 * tall;
    menuYaw = (1 - tall) * (height <= 500 ? 0.36 : 0.2);
    camera.updateProjectionMatrix();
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
      shake = 0;
      lastSecond = 0;
      praiseAt = 5;
      landed = false;
      nibble = 0;
      sound.gavel();
      sound.coo(false);
    },
    update(dt, input) {
      meeting.update(dt, input);
      if (meeting.stage === 'over') return;
      readouts(input.device);
      animate(dt, true);
      const next = meeting.stage === 'meeting' && meeting.pecked < 3 ? meeting.next() : null;
      const word = input.device === 'touch' ? 'TAP PECK!' : input.device === 'gamepad' ? 'PRESS A!' : 'CLICK!';
      const hot = next !== null && meeting.inReach() === next;
      const left = Math.ceil(ROUND_SECONDS - meeting.time);
      overlay.draw(dt, next ? { text: hot ? word : 'PECK ME', x: next.x, y: TABLE_Y, z: next.z, hot } : null, meeting.stage === 'meeting' && left <= 5 ? left : 0);
    },
    idle(dt) {
      cooAt -= dt;
      if (cooAt <= 0) { cooAt = 5 + Math.random() * 5; if (meeting.stage === 'waiting') { pigeon.peck(); sound.coo(true); } }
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
          canPeck: meeting.inReach() ? 1 : 0,
        },
      };
    },
    resize: frame,
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Pigeon CEO',
  tagline: 'You are a pigeon. Nobody has noticed.',
  briefing: 'Peck the agenda papers before a human reads one. Three get read and security throws bread. Hold the chair for 40 seconds.',
  theme: { accent: '#ffcf3f', ink: '#fff8e6', surface: '#1f3b63' },
  actions: { primary: 'Peck' },
  setup,
};
