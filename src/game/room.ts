// The boardroom: one long table running under the camera, a wall with a chart,
// a window onto the city, and a portrait of the founder.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Kit } from '../platform/kit/types';
import { fuse, put, type Shop } from './materials';
import { SKY_STORIES, carpet, deepSpace, grain, portrait, sign, skyline, wood } from './textures';
import { TABLE_FOOT_Z, TABLE_HALF_WIDTH, TABLE_HEAD_Z, TABLE_Y } from './tuning';

export const WALL_Z = -7.2;
export const CHART = { x: -0.25, y: 5.32 };
export const DOOR_X = 3.15;

export interface Room {
  /** Turns the room light red for a moment when a paper is read. */
  alarm(): void;
  /** Something hit the table: the mugs hop and the founder swings. */
  thump(strength: number): void;
  /** `mania` is 0 to 4. The building goes up with the stock, and the light goes with it. */
  update(dt: number, mania: number): void;
}

export function buildRoom(kit: Kit, scene: THREE.Scene, shop: Shop): Room {
  scene.background = new THREE.Color(0xe9dcc3);
  scene.fog = new THREE.Fog(0xe9dcc3, 22, 60);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.2;
  generator.dispose();

  const hemisphere = new THREE.HemisphereLight(0xfff4de, 0x6d5a4a, 1.15);
  scene.add(hemisphere);
  const lamp = new THREE.DirectionalLight(0xfff0d2, 2.6);
  lamp.position.set(-5, 12, 6);
  lamp.target.position.set(0, 1, -2.5);
  lamp.castShadow = kit.quality !== 'low';
  const size = kit.quality === 'high' ? 2048 : 1024;
  lamp.shadow.mapSize.set(size, size);
  lamp.shadow.camera.left = -8;
  lamp.shadow.camera.right = 8;
  lamp.shadow.camera.top = 8;
  lamp.shadow.camera.bottom = -8;
  lamp.shadow.camera.far = 30;
  lamp.shadow.normalBias = 0.03;
  scene.add(lamp, lamp.target);
  // From behind the camera, so that nobody at our end of the table is only an outline.
  const fill = new THREE.DirectionalLight(0xffe6cf, 0.95);
  fill.position.set(4, 7, 14);
  scene.add(fill);

  // Floor, wall, wainscot.
  const floor = put(scene, new THREE.PlaneGeometry(40, 30).rotateX(-Math.PI / 2), shop.printed(carpet(kit), 0.95), 0, 0, 2);
  floor.castShadow = false;
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf0b95c, roughness: 0.9, bumpMap: grain(kit, 11, 12, 5), bumpScale: 0.8 });
  put(scene, new THREE.PlaneGeometry(40, 14), plaster, 0, 7, WALL_Z).castShadow = false;
  const panel = shop.printed(wood(kit, '#8a5630', '#4a2a14', 4, 8, 1), 0.55);
  put(scene, new THREE.BoxGeometry(40, 2.1, 0.12), panel, 0, 1.05, WALL_Z + 0.02);
  put(scene, new THREE.BoxGeometry(40, 0.16, 0.24), shop.smooth(0x5b3820, 0.5), 0, 2.15, WALL_Z + 0.06);

  // Behind the wallpaper there is only space. It shows through when the building gets there.
  const stars = deepSpace(kit);
  const beyond = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: stars, emissiveIntensity: 0.95, roughness: 1, transparent: true, opacity: 0, depthWrite: false });
  const outside = put(new THREE.Group(), new THREE.PlaneGeometry(40, 12), beyond, 0, 8.2, WALL_Z + 0.02);
  outside.castShadow = false;
  outside.receiveShadow = false;

  // The table.
  const length = TABLE_FOOT_Z - TABLE_HEAD_Z;
  const middle = (TABLE_FOOT_Z + TABLE_HEAD_Z) / 2;
  const topWood = shop.printed(wood(kit, '#a8623a', '#5c2f18', 9, 1, 3), 0.32);
  put(scene, new THREE.BoxGeometry(TABLE_HALF_WIDTH * 2, 0.2, length), topWood, 0, TABLE_Y - 0.1, middle);
  const edge = shop.smooth(0x5a2d18, 0.4);
  for (const side of [-1, 1]) put(scene, new THREE.BoxGeometry(0.12, 0.26, length + 0.1), edge, side * TABLE_HALF_WIDTH, TABLE_Y - 0.11, middle);
  put(scene, new THREE.BoxGeometry(TABLE_HALF_WIDTH * 2 + 0.12, 0.26, 0.12), edge, 0, TABLE_Y - 0.11, TABLE_HEAD_Z);
  // A strip of green leather down the middle: where the papers run.
  put(scene, new THREE.BoxGeometry(TABLE_HALF_WIDTH * 2 - 0.55, 0.012, length - 0.5), shop.cloth(0x2f7a5c), 0, TABLE_Y + 0.004, middle).castShadow = false;
  for (const z of [-3.6, 2]) put(scene, new THREE.BoxGeometry(2.4, TABLE_Y - 0.2, 0.9), edge, 0, (TABLE_Y - 0.2) / 2, z);

  // Mugs and water at the seats.
  const mugs: ReadonlyArray<readonly [number, number, number]> = [[-2.08, -2.6, 0xffffff], [2.08, -0.5, 0xf2b632], [-2.08, -0.4, 0xe3263a], [2.08, -2.7, 0x5bc0c9]];
  const hoppers = mugs.map(([x, z, colour], i) => {
    const mug = new THREE.Group();
    mug.position.set(x, TABLE_Y, z);
    put(mug, new THREE.CylinderGeometry(0.15, 0.12, 0.3, 16), shop.smooth(colour, 0.35), 0, 0.15, 0);
    put(mug, new THREE.CylinderGeometry(0.125, 0.125, 0.02, 14), shop.smooth(0x3a1f10, 0.2), 0, 0.3, 0);
    put(mug, new THREE.TorusGeometry(0.09, 0.026, 6, 14), shop.smooth(colour, 0.35), Math.sign(x) * 0.19, 0.15, 0);
    fuse(mug);
    scene.add(mug);
    return { mug, up: 0, speed: 0, tip: i % 2 ? 1 : -1 };
  });

  // The CEO's empty chair, tall enough for someone who sits in chairs.
  const leather = shop.smooth(0x6e2f38, 0.45);
  put(scene, new THREE.BoxGeometry(1.7, 2.7, 0.3), leather, 0, 1.75, TABLE_HEAD_Z - 0.75);
  for (const side of [-1, 1]) put(scene, new THREE.SphereGeometry(0.13, 12, 10), shop.metal(0xe2b95a), side * 0.75, 3.15, TABLE_HEAD_Z - 0.75);

  // Window on the left, founder beyond it, and the name of the game over the chart. Nobody has read that either.
  const trim = shop.smooth(0xfff6e2, 0.6);
  const view = skyline(kit);
  put(scene, new THREE.PlaneGeometry(3.3, 3.1), new THREE.MeshBasicMaterial({ map: view }), -4.75, 4.3, WALL_Z + 0.05).castShadow = false;
  for (const y of [2.7, 5.9]) put(scene, new THREE.BoxGeometry(3.7, 0.2, 0.25), trim, -4.75, y, WALL_Z + 0.1);
  for (const x of [-6.45, -4.75, -3.05]) put(scene, new THREE.BoxGeometry(0.16, 3.3, 0.22), trim, x, 4.3, WALL_Z + 0.1);
  const founder = new THREE.Group();
  founder.position.set(5.9, 5.45, WALL_Z + 0.12);
  put(founder, new THREE.BoxGeometry(1.75, 2.15, 0.14), shop.metal(0xd8a63e), 0, -1.05, 0);
  put(founder, new THREE.PlaneGeometry(1.5, 1.88), shop.printed(portrait(kit)), 0, -1.05, 0.09).castShadow = false;
  scene.add(founder);
  put(scene, new THREE.BoxGeometry(4.4, 0.62, 0.12), shop.printed(sign(kit, 'PIGEON CEO', '#1f3b63', '#ffe9b8', 640, 90)), 0.35, 5.76, WALL_Z + 0.08);

  // A plant nobody waters.
  const leaf = shop.smooth(0x3e8a4a, 0.6);
  put(scene, new THREE.CylinderGeometry(0.45, 0.34, 0.8, 16), shop.smooth(0xd2603a, 0.7), 7.9, 0.4, WALL_Z + 1.1);
  for (let i = 0; i < 9; i += 1) {
    const blade = put(scene, new THREE.ConeGeometry(0.16, 2.1, 5), leaf, 7.9 + Math.cos(i * 2.4) * 0.35, 1.7, WALL_Z + 1.1 + Math.sin(i * 2.4) * 0.35);
    blade.rotation.set(Math.sin(i * 2.4) * 0.5, 0, -Math.cos(i * 2.4) * 0.5);
  }

  fuse(scene);
  scene.add(outside);

  const calm = new THREE.Color(0xfff4de);
  const red = new THREE.Color(0xff5a3c);
  /** The wallpaper, quarter by quarter: from office to not an office at all. */
  const paint = [0xf0b95c, 0xf5a64e, 0xf7925f, 0xf07a86, 0x8a5fd0].map((hex) => new THREE.Color(hex));
  const noon = new THREE.Color(0xfff0d2);
  const space = new THREE.Color(0xb9a4ff);
  let alarm = 0;
  let altitude = 0;
  let clock = 0;
  let swing = 0;
  let swingSpeed = 0;
  return {
    alarm() { alarm = kit.reducedMotion ? 0.35 : 1; },
    thump(strength) {
      const push = kit.reducedMotion ? strength * 0.25 : strength;
      for (const hopper of hoppers) { hopper.speed = (1.5 + Math.random() * 1.6) * push * Math.max(0.2, 1 - hopper.up * 1.1); hopper.tip *= -1; }
      swingSpeed += (swing > 0 ? 1 : -1) * push * 1.5;
    },
    update(dt, mania) {
      clock += dt;
      for (const hopper of hoppers) {
        hopper.speed -= 17 * dt;
        hopper.up += hopper.speed * dt;
        if (hopper.up <= 0) { hopper.up = 0; hopper.speed = hopper.speed < -1.2 ? hopper.speed * -0.4 : 0; }
        hopper.mug.position.y = TABLE_Y + hopper.up;
        hopper.mug.rotation.z = hopper.up * 1.3 * hopper.tip;
      }
      swingSpeed += (-swing * 40 - swingSpeed * 1.4) * dt;
      swing = Math.max(-0.7, Math.min(0.7, swing + swingSpeed * dt));
      founder.rotation.z = swing;
      const shadows = kit.quality !== 'low';
      if (lamp.castShadow !== shadows) lamp.castShadow = shadows;
      alarm = Math.max(0, alarm - dt * 1.6);
      hemisphere.color.lerpColors(calm, red, alarm);
      const high = Math.max(0, Math.min(1, (mania - 2) / 2));
      altitude += (high - altitude) * Math.min(1, dt * 0.9);
      const at = Math.min(3, Math.floor(mania));
      plaster.color.lerpColors(paint[at], paint[at + 1], Math.min(1, mania - at));
      beyond.opacity = Math.max(0, Math.min(1, (altitude - 0.58) / 0.3));
      outside.visible = beyond.opacity > 0.01;
      if (!kit.reducedMotion) stars.offset.x += dt * 0.012 * altitude;
      // A slow turn through the party colours, never a flash.
      space.setHSL(0.74 + (kit.reducedMotion ? 0 : Math.sin(clock * 0.9) * 0.13), 0.85, 0.8);
      view.offset.y = altitude * (SKY_STORIES - 1) / SKY_STORIES;
      hemisphere.color.lerp(space, altitude * 0.45 * (1 - alarm));
      lamp.color.copy(noon).lerp(space, altitude * 0.55).lerp(red, alarm * 0.6);
    },
  };
}
