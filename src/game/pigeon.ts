// The CEO. A pigeon in a collar and tie, facing down the table at the board
// (and at us), with the walk every pigeon has: the head waits, then catches up.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fuse, put, type Shop } from './materials';
import { sheen } from './textures';

export interface PigeonPose {
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  /** 0 to 1: how pleased with itself it is. */
  pride: number;
  /** The bread is out: eyes wide, no dignity. */
  smitten: boolean;
  /** Times its first size. */
  size: number;
  /** Hats worn, one on top of the other. */
  hats: number;
  shades: boolean;
}

export interface Pigeon {
  group: THREE.Group;
  peck(): void;
  update(dt: number, pose: PigeonPose): void;
}

const PECK_TIME = 0.24;
const HAT_RISE = 0.33;
/** Where the hats rest when the head is up, measured from the feet. */
const HAT_REST = 2.2;
/** The hats never get further above that than this. */
const HAT_FLIGHT = 0.8;

export function buildPigeon(kit: Kit, shop: Shop): Pigeon {
  const grey = shop.cloth(0x8fa0b5);
  const pale = shop.cloth(0xb9c5d3);
  const dark = shop.cloth(0x3c4657);
  const pink = shop.smooth(0xf0647a, 0.55);
  const white = shop.smooth(0xffffff, 0.6);
  const beakMaterial = shop.smooth(0x4a4a52, 0.4);
  const iris = shop.smooth(0xff7a1a, 0.25);
  const black = shop.smooth(0x101114, 0.15);
  const tieMaterial = shop.smooth(0xe3263a, 0.5);
  const neckMaterial = new THREE.MeshStandardMaterial({ map: sheen(kit), roughness: 0.35, metalness: 0.35 });

  const group = new THREE.Group();
  const waddle = new THREE.Group();
  group.add(waddle);

  // Legs stay on the table; everything above them tips forward for a peck.
  const legs: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.24, 0.5, 0);
    put(leg, new THREE.CylinderGeometry(0.05, 0.055, 0.5, 8), pink, 0, -0.25, 0);
    for (const turn of [-0.5, 0, 0.5]) {
      const toe = put(leg, new THREE.CapsuleGeometry(0.035, 0.22, 3, 6).rotateX(Math.PI / 2), pink, Math.sin(turn) * 0.13, -0.47, 0.12);
      toe.rotation.y = turn;
    }
    waddle.add(leg);
    legs.push(leg);
  }

  const body = new THREE.Group();
  body.position.set(0, 0.5, 0);
  waddle.add(body);
  const barrel = put(body, new THREE.SphereGeometry(0.62, 24, 18), grey, 0, 0.42, -0.08);
  barrel.scale.set(0.95, 0.88, 1.2);
  barrel.rotation.x = -0.35;
  const chest = put(body, new THREE.SphereGeometry(0.5, 22, 16), pale, 0, 0.5, 0.3);
  chest.scale.set(0.98, 1, 0.8);
  const tail = put(body, new THREE.BoxGeometry(0.5, 0.07, 0.8), dark, 0, 0.18, -0.95);
  tail.rotation.x = 0.2;
  const wings: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const wing = new THREE.Group();
    wing.position.set(side * 0.55, 0.66, 0.02);
    const blade = put(wing, new THREE.SphereGeometry(0.5, 16, 12), pale, side * 0.03, -0.18, -0.2);
    blade.scale.set(0.2, 0.7, 1.2);
    for (const z of [-0.32, -0.55]) {
      const bar = put(wing, new THREE.BoxGeometry(0.06, 0.5, 0.1), dark, side * 0.1, -0.2, z);
      bar.rotation.x = 0.35;
    }
    body.add(wing);
    wings.push(wing);
  }

  const neck = new THREE.Group();
  neck.position.set(0, 0.72, 0.26);
  body.add(neck);
  const neckMesh = put(neck, new THREE.CylinderGeometry(0.22, 0.4, 0.72, 20), neckMaterial, 0, 0.26, 0.02);
  neckMesh.rotation.x = 0.08;

  // Collar and tie: the whole disguise.
  put(neck, new THREE.CylinderGeometry(0.32, 0.41, 0.17, 20), white, 0, 0.16, 0.03);
  for (const side of [-1, 1]) {
    const wingTip = put(neck, new THREE.ConeGeometry(0.14, 0.26, 3), white, side * 0.13, 0.08, 0.4);
    wingTip.rotation.set(0.15, 0, Math.PI + side * 0.45);
    wingTip.scale.z = 0.3;
  }
  const tie = new THREE.Group();
  tie.position.set(0, 0.1, 0.47);
  neck.add(tie);
  const knot = put(tie, new THREE.CylinderGeometry(0.12, 0.07, 0.17, 4).rotateY(Math.PI / 4), tieMaterial, 0, 0, 0);
  knot.scale.z = 0.6;
  const shape = new THREE.Shape();
  shape.moveTo(-0.07, 0);
  shape.lineTo(0.07, 0);
  shape.lineTo(0.18, -0.62);
  shape.lineTo(0, -0.82);
  shape.lineTo(-0.18, -0.62);
  shape.closePath();
  const blade = put(tie, new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), tieMaterial, 0, -0.06, 0.02);
  blade.rotation.x = -0.12;

  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.06);
  neck.add(head);
  put(head, new THREE.SphereGeometry(0.33, 22, 18), shop.cloth(0x6f8098), 0, 0.06, 0);
  const beak = put(head, new THREE.ConeGeometry(0.1, 0.36, 10).rotateX(Math.PI / 2), beakMaterial, 0, -0.01, 0.44);
  beak.scale.y = 0.8;
  put(head, new THREE.SphereGeometry(0.09, 12, 10), white, 0, 0.07, 0.31).scale.set(1.2, 0.7, 0.8);
  const eyes: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * 0.22, 0.13, 0.2);
    eye.rotation.y = side * 0.62;
    put(eye, new THREE.SphereGeometry(0.125, 16, 12), white).scale.z = 0.6;
    put(eye, new THREE.SphereGeometry(0.1, 16, 12), iris, 0, 0, 0.035).scale.z = 0.6;
    put(eye, new THREE.SphereGeometry(0.05, 12, 10), black, 0, 0, 0.085).scale.z = 0.6;
    head.add(eye);
    eyes.push(eye);
  }

  // A top hat for every good quarter. Each stands on the one below, so the whole tower sways.
  const felt = shop.cloth(0x2a2438);
  const bands = [tieMaterial, shop.smooth(0xffcf3f, 0.5), shop.smooth(0x2e9c8f, 0.5)];
  const hats: THREE.Group[] = [];
  // The tower is not nailed on: the head goes down for a peck, the hats find out a moment later.
  const tower = new THREE.Group();
  tower.position.set(0, HAT_REST, 0.32);
  waddle.add(tower);
  for (let i = 0; i < 5; i += 1) {
    const hat = new THREE.Group();
    hat.position.set(0, i ? HAT_RISE : 0, 0);
    put(hat, new THREE.CylinderGeometry(0.36, 0.36, 0.045, 24), felt, 0, 0.02, 0);
    put(hat, new THREE.CylinderGeometry(0.25, 0.22, HAT_RISE - 0.02, 24), felt, 0, HAT_RISE / 2 + 0.02, 0);
    put(hat, new THREE.CylinderGeometry(0.238, 0.23, 0.09, 24), bands[i % bands.length], 0, 0.1, 0);
    fuse(hat);
    hat.scale.setScalar(0.001);
    (i ? hats[i - 1] : tower).add(hat);
    hats.push(hat);
  }
  // Square sunglasses that come down when the line goes up.
  const shades = new THREE.Group();
  put(shades, new THREE.BoxGeometry(0.74, 0.05, 0.06), black, 0, 0.06, 0);
  for (const side of [-1, 1]) {
    put(shades, new THREE.BoxGeometry(0.3, 0.17, 0.06), black, side * 0.2, -0.02, 0);
    put(shades, new THREE.BoxGeometry(0.07, 0.05, 0.065), white, side * 0.2 - 0.07, 0.02, 0.005);
  }
  fuse(shades);
  head.add(shades);

  for (const part of [body, neck, tie, head, ...legs, ...wings, ...eyes]) fuse(part);

  let peckAt = 1;
  let stride = 0;
  let clock = 0;
  let blink = 2;
  let tieSwing = 0;
  let tieSpeed = 0;
  let lastVx = 0;
  let lean = 0;
  let sway = 0;
  let swaySpeed = 0;
  let lastSway = 0;
  let drop = 0;
  let towerSpeed = 0;
  let plop = 0;
  let squash = 0;
  let squashSpeed = 0;
  const crown = new THREE.Vector3();
  const grown = hats.map(() => 0);

  return {
    group,
    peck() {
      peckAt = 0;
      tieSpeed += 5;
      swaySpeed += (Math.random() < 0.5 ? -1 : 1) * 2.4;
      squashSpeed += kit.reducedMotion ? 2 : 7;
      if (!kit.reducedMotion) towerSpeed = 3;
    },
    update(dt, pose) {
      clock += dt;
      peckAt = Math.min(1, peckAt + dt / PECK_TIME);
      const speed = Math.hypot(pose.vx, pose.vz);
      stride += dt * speed * 1.7;
      const walking = Math.min(1, speed / 2.5);

      // Down in a snap, up a little slower.
      const down = peckAt < 0.3 ? 1 - Math.pow(1 - peckAt / 0.3, 2) : 1 - Math.pow((peckAt - 0.3) / 0.7, 1.6);
      body.rotation.x = down * 0.82 - pose.pride * 0.1 * (1 - down);
      neck.rotation.x = down * 0.62;
      head.rotation.x = down * 0.18;
      neck.scale.y = 1 + down * 0.25;
      // Flat as it hits, tall as it comes back.
      squashSpeed += (-squash * 420 - squashSpeed * 15) * dt;
      squash = Math.max(-0.22, Math.min(0.22, squash + squashSpeed * dt));
      waddle.scale.set(1 + squash * 0.7, 1 - squash, 1 + squash * 0.7);

      const breath = Math.sin(clock * 2.4) * 0.012;
      body.scale.setScalar(1 + breath + pose.pride * 0.07);
      // Head bob: hold still while the body walks under it, then jerk forward.
      const beat = stride - Math.floor(stride);
      const bob = beat < 0.7 ? beat / 0.7 : 1 - (beat - 0.7) / 0.3;
      head.position.z = 0.06 + (0.12 - bob * 0.24) * walking;
      head.rotation.y = walking > 0.1 ? 0 : Math.round(Math.sin(clock * 0.9) * 1.4) * 0.22 * (1 - down);
      head.rotation.z = walking > 0.1 ? 0 : Math.round(Math.sin(clock * 0.53 + 1)) * 0.14 * (1 - down);

      legs.forEach((leg, i) => {
        const phase = stride * Math.PI * 2 + i * Math.PI;
        leg.rotation.x = Math.sin(phase) * 0.55 * walking;
        leg.position.y = 0.5 + Math.max(0, Math.cos(phase)) * 0.08 * walking;
      });
      lean += (pose.vx * 0.05 - lean) * Math.min(1, dt * 12);
      waddle.rotation.z = Math.sin(stride * Math.PI * 2) * 0.1 * walking - lean * 0.5;
      waddle.rotation.y = lean * 1.6;

      tieSpeed += (-tieSwing * 160 - tieSpeed * 9 - (pose.vx - lastVx) * 3) * dt;
      tieSwing = Math.max(-1.1, Math.min(1.1, tieSwing + tieSpeed * dt));
      lastVx = pose.vx;
      tie.rotation.z = tieSwing;
      tie.rotation.x = -down * 1.2;

      const flap = pose.smitten ? 0.5 + Math.sin(clock * 38) * 0.5 : down * 0.45;
      wings.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * flap; });

      blink -= dt;
      if (blink < -0.1) blink = 1.4 + Math.random() * 2.5;
      const wide = pose.smitten ? 1.55 : 1;
      for (const eye of eyes) eye.scale.set(wide, blink < 0 && !pose.smitten ? 0.1 : wide, wide);

      swaySpeed += (-sway * 130 - swaySpeed * 5 - (pose.vx - lastSway) * 1.6) * dt;
      lastSway = pose.vx;
      sway = Math.max(-0.4, Math.min(0.4, sway + swaySpeed * dt));
      head.updateWorldMatrix(true, false);
      waddle.worldToLocal(head.localToWorld(crown.set(0, 0.06, 0)));
      crown.y += 0.26;
      const floor = kit.reducedMotion ? crown.y : Math.max(crown.y, HAT_REST - 0.12);
      towerSpeed -= 24 * dt;
      tower.position.y = Math.min(HAT_REST + HAT_FLIGHT, tower.position.y + towerSpeed * dt);
      if (tower.position.y <= floor) {
        if (towerSpeed < -1.5) plop = 1;
        tower.position.y = floor;
        towerSpeed = 0;
      }
      const follow = 1 - Math.exp(-dt * (kit.reducedMotion ? 60 : down > 0.1 ? 2.5 : 24));
      tower.position.x += (crown.x - tower.position.x) * follow;
      tower.position.z += (crown.z - tower.position.z) * follow;
      plop = Math.max(0, plop - dt * 7);
      tower.scale.set(1 + plop * 0.16, 1 - plop * 0.22, 1 + plop * 0.16);

      hats.forEach((hat, i) => {
        // Pops on a little too big and settles.
        grown[i] = Math.max(0, Math.min(1, grown[i] + (i < pose.hats ? dt * 3.2 : -dt * 8)));
        const t = grown[i];
        hat.scale.setScalar(Math.max(0.001, t + Math.sin(t * Math.PI) * 0.45));
        hat.visible = t > 0;
        hat.rotation.z = sway * 0.45 + Math.sin(clock * 3.1 + i * 0.9) * 0.022 * i;
        // They come apart in the air and close up again when they land.
        if (i) hat.position.y = HAT_RISE + Math.max(0, tower.position.y - HAT_REST) * 0.22;
      });
      drop += ((pose.shades && !pose.smitten ? 1 : 0) - drop) * Math.min(1, dt * 6);
      shades.visible = drop > 0.02;
      shades.position.set(0, 0.15 + (1 - drop) * 0.9, 0.36);
      shades.scale.setScalar(0.3 + drop * 0.85);

      group.scale.setScalar(pose.size);
      group.position.set(pose.x, pose.y, pose.z);
    },
  };
}
