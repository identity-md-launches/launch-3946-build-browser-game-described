// The boardroom: one long table running under the camera, a wall with a chart,
// a window onto the city, and a portrait of the founder.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Kit } from '../platform/kit/types';
import { fuse, put, type Shop } from './materials';
import { SKY_STORIES, carpet, grain, portrait, sign, skyline, wood } from './textures';
import { TABLE_FOOT_Z, TABLE_HALF_WIDTH, TABLE_HEAD_Z, TABLE_Y } from './tuning';

export const WALL_Z = -7.2;
export const CHART = { x: -0.25, y: 5.32 };
export const DOOR_X = 3.15;

export interface Room {
  /** Turns the room light red for a moment when a paper is read. */
  alarm(): void;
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

  // Floor, wall, wainscot.
  const floor = put(scene, new THREE.PlaneGeometry(40, 30).rotateX(-Math.PI / 2), shop.printed(carpet(kit), 0.95), 0, 0, 2);
  floor.castShadow = false;
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf0b95c, roughness: 0.9, bumpMap: grain(kit, 11, 12, 5), bumpScale: 0.8 });
  put(scene, new THREE.PlaneGeometry(40, 14), plaster, 0, 7, WALL_Z).castShadow = false;
  const panel = shop.printed(wood(kit, '#8a5630', '#4a2a14', 4, 8, 1), 0.55);
  put(scene, new THREE.BoxGeometry(40, 2.1, 0.12), panel, 0, 1.05, WALL_Z + 0.02);
  put(scene, new THREE.BoxGeometry(40, 0.16, 0.24), shop.smooth(0x5b3820, 0.5), 0, 2.15, WALL_Z + 0.06);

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
  for (const [x, z, colour] of mugs) {
    put(scene, new THREE.CylinderGeometry(0.13, 0.11, 0.28, 16), shop.smooth(colour, 0.35), x, TABLE_Y + 0.14, z);
    put(scene, new THREE.CylinderGeometry(0.11, 0.11, 0.02, 14), shop.smooth(0x3a1f10, 0.2), x, TABLE_Y + 0.28, z);
    put(scene, new THREE.TorusGeometry(0.08, 0.022, 6, 14), shop.smooth(colour, 0.35), x + Math.sign(x) * 0.17, TABLE_Y + 0.14, z);
  }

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
  put(scene, new THREE.BoxGeometry(1.75, 2.15, 0.14), shop.metal(0xd8a63e), 5.9, 4.4, WALL_Z + 0.06);
  put(scene, new THREE.PlaneGeometry(1.5, 1.88), shop.printed(portrait(kit)), 5.9, 4.4, WALL_Z + 0.15).castShadow = false;
  put(scene, new THREE.BoxGeometry(4.4, 0.62, 0.12), shop.printed(sign(kit, 'PIGEON CEO', '#1f3b63', '#ffe9b8', 640, 90)), 0.35, 5.76, WALL_Z + 0.08);

  // A plant nobody waters.
  const leaf = shop.smooth(0x3e8a4a, 0.6);
  put(scene, new THREE.CylinderGeometry(0.45, 0.34, 0.8, 16), shop.smooth(0xd2603a, 0.7), 7.9, 0.4, WALL_Z + 1.1);
  for (let i = 0; i < 9; i += 1) {
    const blade = put(scene, new THREE.ConeGeometry(0.16, 2.1, 5), leaf, 7.9 + Math.cos(i * 2.4) * 0.35, 1.7, WALL_Z + 1.1 + Math.sin(i * 2.4) * 0.35);
    blade.rotation.set(Math.sin(i * 2.4) * 0.5, 0, -Math.cos(i * 2.4) * 0.5);
  }

  fuse(scene);

  const calm = new THREE.Color(0xfff4de);
  const red = new THREE.Color(0xff5a3c);
  const noon = new THREE.Color(0xfff0d2);
  const space = new THREE.Color(0xb9a4ff);
  let alarm = 0;
  let altitude = 0;
  return {
    alarm() { alarm = kit.reducedMotion ? 0.35 : 1; },
    update(dt, mania) {
      alarm = Math.max(0, alarm - dt * 1.6);
      hemisphere.color.lerpColors(calm, red, alarm);
      const high = Math.max(0, Math.min(1, (mania - 2) / 2));
      altitude += (high - altitude) * Math.min(1, dt * 0.9);
      view.offset.y = altitude * (SKY_STORIES - 1) / SKY_STORIES;
      hemisphere.color.lerp(space, altitude * 0.45 * (1 - alarm));
      lamp.color.copy(noon).lerp(space, altitude * 0.55).lerp(red, alarm * 0.6);
    },
  };
}
