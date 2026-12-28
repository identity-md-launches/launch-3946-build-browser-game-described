// Security. One misread paper opens the door, two bring the guard in with a
// loaf, and three send slices of it down the table: the bigger the bird, the
// bigger the bread and the more of it.
import * as THREE from 'three';
import { fuse, put, stretch, type Shop } from './materials';
import { sign } from './textures';
import type { Kit } from '../platform/kit/types';
import { TABLE_Y } from './tuning';

export interface Guard {
  /** 0 to 3 papers read. */
  alert(level: number): void;
  throwBread(size: number, slices: number): void;
  reset(): void;
  update(dt: number): void;
  /** Where the bread lies once it has landed, or null. */
  landed(): THREE.Vector3 | null;
}

const FLIGHT = 0.65;
const WIND_UP = 0.3;
/** Where each slice comes down, measured from BREAD_SPOT. */
const SCATTER: ReadonlyArray<readonly [number, number]> = [[0, 0], [-1.9, 0.4], [0.7, 1.5], [-0.9, 1.7], [-2.2, 1.9]];
export const BREAD_SPOT: readonly [number, number] = [0.75, -2.1];

export function buildGuard(kit: Kit, scene: THREE.Scene, shop: Shop, doorX: number, wallZ: number): Guard {
  // The doorway, its door on a hinge, and the sign over it.
  const dark = shop.smooth(0x1b1d24, 0.9);
  const frame = shop.smooth(0x5b3820, 0.5);
  put(scene, new THREE.BoxGeometry(1.7, 4.5, 0.06), dark, doorX, 2.25, wallZ + 0.05).castShadow = false;
  for (const side of [-1, 1]) put(scene, new THREE.BoxGeometry(0.2, 4.7, 0.3), frame, doorX + side * 0.95, 2.35, wallZ + 0.12);
  put(scene, new THREE.BoxGeometry(2.1, 0.22, 0.3), frame, doorX, 4.62, wallZ + 0.12);
  const plate = put(scene, new THREE.BoxGeometry(1.8, 0.42, 0.1), shop.printed(sign(kit, 'SECURITY', '#e3263a', '#ffffff', 256, 60)), doorX, 5.02, wallZ + 0.12);
  const hinge = new THREE.Group();
  hinge.position.set(doorX + 0.85, 0, wallZ + 0.16);
  put(hinge, new THREE.BoxGeometry(1.7, 4.5, 0.12), shop.smooth(0x9a6438, 0.5), -0.85, 2.25, 0);
  put(hinge, new THREE.SphereGeometry(0.1, 12, 10), shop.metal(0xe2b95a), -1.5, 2.2, 0.12);
  scene.add(hinge);

  const uniform = shop.cloth(0x24406e);
  const skin = shop.smooth(0xd9a077, 0.65);
  const black = shop.smooth(0x101114, 0.25);
  const gold = shop.metal(0xf2c14a);
  const group = new THREE.Group();
  put(group, new THREE.CapsuleGeometry(0.62, 1.5, 6, 18), uniform, 0, 1.95, 0).scale.z = 0.7;
  put(group, new THREE.BoxGeometry(1.1, 0.16, 0.95), black, 0, 1.45, 0);
  put(group, new THREE.CylinderGeometry(0.13, 0.13, 0.06, 6).rotateX(Math.PI / 2), gold, 0.28, 2.5, 0.42);
  const head = new THREE.Group();
  head.position.set(0, 3.4, 0.05);
  group.add(head);
  put(head, new THREE.SphereGeometry(0.42, 20, 16), skin);
  put(head, new THREE.BoxGeometry(0.72, 0.17, 0.12), black, 0, 0.06, 0.37);
  put(head, new THREE.CapsuleGeometry(0.06, 0.34, 4, 8).rotateZ(Math.PI / 2), shop.cloth(0x2b1c14), 0, -0.17, 0.39);
  put(head, new THREE.CylinderGeometry(0.52, 0.44, 0.26, 20), uniform, 0, 0.38, 0);
  put(head, new THREE.CylinderGeometry(0.46, 0.46, 0.05, 20, 1, false, -Math.PI / 2, Math.PI), black, 0, 0.27, 0.16);
  fuse(group);
  fuse(head);
  const hands: THREE.Mesh[] = [];
  const arms: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i += 1) {
    arms.push(put(group, new THREE.CylinderGeometry(0.14, 0.17, 1, 10), uniform));
    hands.push(put(group, new THREE.SphereGeometry(0.19, 12, 10), skin));
  }
  scene.add(group);

  const slice = new THREE.Shape();
  slice.moveTo(-0.42, -0.45);
  slice.lineTo(0.42, -0.45);
  slice.lineTo(0.42, 0.1);
  slice.bezierCurveTo(0.68, 0.2, 0.55, 0.58, 0, 0.58);
  slice.bezierCurveTo(-0.55, 0.58, -0.68, 0.2, -0.42, 0.1);
  slice.closePath();
  const crust = shop.cloth(0xa8642a);
  const crumb = shop.cloth(0xffe3a8);
  const outer = new THREE.ExtrudeGeometry(slice, { depth: 0.2, bevelEnabled: false });
  const inner = new THREE.ExtrudeGeometry(slice, { depth: 0.24, bevelEnabled: false });
  // The first slice is the one that counts. The rest land around it.
  const loaf = SCATTER.map((): THREE.Group => {
    const bread = new THREE.Group();
    put(bread, outer, crust, 0, 0, -0.1);
    put(bread, inner, crumb, 0, 0, -0.12).scale.set(0.84, 0.84, 1);
    scene.add(bread);
    return bread;
  });

  let level = 0;
  let clock = 0;
  let open = 0;
  let step = 0;
  let thrown = -1;
  let size = 1;
  let slices = 1;
  const from = new THREE.Vector3();
  const to = new THREE.Vector3(BREAD_SPOT[0], TABLE_Y + 0.14, BREAD_SPOT[1]);
  const spot = new THREE.Vector3();
  const shoulder = new THREE.Vector3();
  const reach = new THREE.Vector3();

  return {
    alert(next) { level = next; },
    throwBread(scale, count) { thrown = 0; size = scale; slices = count; },
    reset() { size = 1; slices = 1; level = 0; thrown = -1; open = 0; step = 0; },
    landed() { return thrown >= WIND_UP + FLIGHT ? to : null; },
    update(dt) {
      if (thrown >= 0) thrown += dt;
      clock += dt;
      // The sign has seen the paper too.
      const fuss = kit.reducedMotion ? 0 : level * open;
      plate.scale.setScalar(1 + open * 0.06 + Math.abs(Math.sin(clock * 5)) * 0.07 * fuss);
      plate.rotation.z = Math.sin(clock * 10) * 0.05 * fuss;
      open += ((level > 0 ? 1 : 0) - open) * Math.min(1, dt * 7);
      step += ((level >= 2 ? 1 : level === 1 ? 0.45 : 0) - step) * Math.min(1, dt * 6);
      hinge.rotation.y = open * 1.95;
      group.visible = open > 0.03;
      group.position.set(doorX - 0.1 - step * 0.2, 0, wallZ - 0.7 + step * 1.6);
      group.rotation.y = -0.35;
      head.rotation.y = level === 1 ? 0.35 : 0;

      // The throwing arm: up behind the cap, then down past the hip.
      const wind = thrown < 0 ? 0 : Math.min(1, thrown / WIND_UP);
      const release = thrown < WIND_UP ? 0 : Math.min(1, (thrown - WIND_UP) / 0.16);
      hands.forEach((palm, i) => {
        const s = i ? 1 : -1;
        if (i === 0) reach.set(-0.75, 2.5 + wind * 1.5 - release * 2, 0.6 - wind * 0.8 + release * 1.4);
        else reach.set(s * 0.62, 1.55, 0.35);
        palm.position.copy(reach);
        shoulder.set(s * 0.58, 2.6, 0);
        stretch(arms[i], shoulder, palm.position);
      });

      const seen = group.visible && level >= 2;
      if (seen) {
        group.updateMatrixWorld();
        from.copy(hands[0].position);
        from.y += 0.4;
        group.localToWorld(from);
      }
      loaf.forEach((bread, i) => {
        const since = thrown - WIND_UP - i * 0.11;
        bread.visible = seen && (i === 0 || (i < slices && since > 0));
        if (!bread.visible) return;
        if (since < 0) { bread.scale.setScalar(1); bread.position.copy(from); bread.rotation.set(0, 0, 0.1); return; }
        const t = Math.min(1, since / FLIGHT);
        bread.scale.setScalar(1 + (size - 1) * t);
        spot.set(to.x + SCATTER[i][0], to.y + i * 0.01, to.z + SCATTER[i][1]);
        bread.position.lerpVectors(from, spot, t);
        bread.position.y += Math.sin(t * Math.PI) * 2.2;
        bread.rotation.set(-Math.PI / 2 * t - (1 - t) * 7, 0, t * 6.6 + i * 1.3 * t);
      });
    },
  };
}
