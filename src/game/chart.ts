// The wall chart: one arrow going up, hung from one nail. Every peck knocks
// it, and it never quite forgets. In the fourth quarter the arrow leaves the
// paper, and after that the whole thing spins.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fuse, put, type Shop } from './materials';
import { DISPLAY, pen } from './textures';

export interface Chart {
  /** `quarter` is 0 to 4: in the last a knock sets it spinning too. */
  knock(strength: number, quarter: number): void;
  reset(): void;
  /** Drops off its nail when the meeting is won. */
  drop(): void;
  update(dt: number, wobble: number, quarter: number): void;
}

const W = 512;
const H = 332;
/** How far the middle of the chart hangs below its nail. */
const MIDDLE = 1.62;
const MOST_SWING = 1.05;
const BARS: readonly number[] = [0.12, 0.2, 0.17, 0.32, 0.4, 0.38, 0.6, 0.82];

export function buildChart(kit: Kit, scene: THREE.Scene, shop: Shop, x: number, y: number, z: number): Chart {
  const canvas = kit.canvas2d(W, H);
  const ctx = pen(canvas);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const paint = (mess: number, time: number): void => {
    const shake = (i: number, much: number): number => Math.sin(time * (7 + i * 1.3) + i * 2.1) * much * mess;
    ctx.fillStyle = '#fffdf2';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#cfd8dc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let gy = 90; gy < 300; gy += 42) { ctx.moveTo(34, gy + shake(gy, 3)); ctx.lineTo(486, gy + shake(gy + 1, 3)); }
    ctx.stroke();
    ctx.fillStyle = '#17181c';
    ctx.font = `900 42px ${DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('COO PER QUARTER', W / 2, 40 + shake(3, 5), 440);
    BARS.forEach((bar, i) => {
      const h = Math.max(8, (bar + shake(i, 0.16)) * 215);
      ctx.fillStyle = i % 2 ? '#2e9c8f' : '#2a7f9d';
      ctx.fillRect(48 + i * 54, 300 - h, 36, h);
    });
    ctx.strokeStyle = '#e3263a';
    ctx.lineWidth = 13;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    let endX = 0;
    let endY = 0;
    BARS.forEach((bar, i) => {
      endX = 60 + i * 53;
      endY = 272 - bar * 205 + shake(i + 9, 46);
      if (i) ctx.lineTo(endX, endY); else ctx.moveTo(endX, endY);
    });
    ctx.stroke();
    ctx.fillStyle = '#e3263a';
    ctx.beginPath();
    ctx.moveTo(endX + 26, endY - 26);
    ctx.lineTo(endX - 30, endY - 16);
    ctx.lineTo(endX + 12, endY + 28);
    ctx.fill();
    texture.needsUpdate = true;
  };
  paint(0, 0);

  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  scene.add(pivot);
  /** Everything that turns about the middle of the chart when it spins. */
  const card = new THREE.Group();
  card.position.y = -MIDDLE;
  pivot.add(card);
  const frame = shop.smooth(0x7a4a24, 0.5);
  put(card, new THREE.BoxGeometry(3.75, 2.5, 0.12), frame);
  put(card, new THREE.PlaneGeometry(3.5, 2.27), shop.printed(texture), 0, 0, 0.07);
  for (const side of [-1, 1]) {
    const string = put(card, new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), shop.smooth(0xe8dcc0), side * 0.5, MIDDLE - 0.19, 0);
    string.rotation.z = side * 1.18;
  }
  fuse(card);
  // The line, once it has gone up too far for the paper.
  const rocket = new THREE.Group();
  rocket.position.set(1.05, 0.3, 0.16);
  rocket.rotation.z = -0.5;
  const red = shop.smooth(0xe3263a, 0.4);
  const shaft = put(rocket, new THREE.BoxGeometry(0.24, 1, 0.14).translate(0, 0.5, 0), red);
  const tip = put(rocket, new THREE.ConeGeometry(0.42, 0.7, 4).rotateY(Math.PI / 4), red);
  tip.scale.z = 0.4;
  card.add(rocket);
  const nail = put(scene, new THREE.SphereGeometry(0.09, 12, 10), shop.metal(0xd8b55a), x, y, z + 0.05);
  nail.castShadow = false;

  let angle = 0;
  let speed = 0;
  let flap = 0;
  let flapSpeed = 0;
  let clock = 0;
  let painted = 0;
  let falling = -1;
  let side = 1;
  let twirl = 0;
  let twirlSpeed = 0;
  let line = 0;

  return {
    knock(strength, quarter) {
      const push = kit.reducedMotion ? strength * 0.2 : strength;
      // Push the way it is already going, so pecks in a row add up.
      side = Math.abs(speed) > 0.4 ? Math.sign(speed) : -side;
      speed += side * (1.1 + push * 4.6);
      flapSpeed += 1.5 + push * 5;
      if (quarter >= 4 && !kit.reducedMotion) twirlSpeed += side * 5.5;
    },
    reset() { angle = 0; speed = 0; flap = 0; flapSpeed = 0; falling = -1; twirl = 0; twirlSpeed = 0; line = 0; pivot.position.y = y; pivot.rotation.set(0, 0, 0); paint(0, 0); },
    drop() { falling = 0; },
    update(dt, wobble, quarter) {
      clock += dt;
      const calm = kit.reducedMotion ? 0.2 : 1;
      speed += (-Math.sin(angle) * 34 - speed * (1.9 - wobble * 0.9) + Math.sin(clock * 5.8) * wobble * 11 * calm) * dt;
      speed = Math.max(-10, Math.min(10, speed));
      angle += speed * dt;
      // Past here it bangs against the picture rail and comes back, so it stays in view.
      if (Math.abs(angle) > MOST_SWING) { angle = Math.sign(angle) * MOST_SWING; speed *= -0.55; }
      flapSpeed += (-flap * 90 - flapSpeed * 4) * dt;
      flap += flapSpeed * dt;
      pivot.rotation.z = angle;
      pivot.rotation.x = Math.max(-0.02, Math.abs(flap) * 0.5) * -1;
      pivot.rotation.y = flap * 0.35;
      pivot.position.z = z + Math.abs(Math.sin(pivot.rotation.x)) * 2.4 + Math.abs(pivot.rotation.y) * 1.6;
      // It comes to rest the right way up, however many turns that took.
      const upright = Math.round(twirl / (Math.PI * 2)) * Math.PI * 2;
      twirlSpeed += ((upright - twirl) * 9 - twirlSpeed * 1.7) * dt;
      twirlSpeed = Math.max(-15, Math.min(15, twirlSpeed));
      twirl += twirlSpeed * dt;
      card.rotation.z = twirl;
      line += ((quarter >= 3 ? 1 : 0) - line) * Math.min(1, dt * 3.5);
      const long = line * (quarter >= 4 ? 2.3 : 1.9);
      rocket.visible = line > 0.02;
      rocket.scale.setScalar(0.2 + line * 0.8 + Math.abs(flap) * 0.3);
      shaft.scale.y = Math.max(0.05, long);
      tip.position.y = long + 0.3;
      if (falling >= 0) { falling += dt; pivot.position.y = Math.max(2.5, y - falling * falling * 9); }
      painted += dt;
      if (painted > 0.07 && wobble > 0.01) { painted = 0; paint(wobble * calm, clock); }
    },
  };
}
