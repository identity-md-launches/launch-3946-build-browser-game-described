// The agenda papers on the table, the ones a director has picked up, and the
// ring that shows where a peck would land.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { put, type Shop } from './materials';
import { AGENDA_ITEMS, PAPER_SLOTS, type Paper } from './meeting';
import { agendaPaper } from './textures';
import { TABLE_Y } from './tuning';

/** What the board must never find out. One line for each AGENDA_ITEMS. */
const HEADLINES: readonly string[] = [
  'IS THE CEO A BIRD?', 'FEATHERS IN PRINTER', 'WHO BOUGHT 9 TONS OF SEED?', 'EGG FOUND IN CHAIR',
  'CEO ATE MY LUNCH', 'COO IS NOT A SPEECH', 'WHY MEET ON THE ROOF?', 'CEO HAS NO HANDS',
  'WHO DID THIS TO MY CAR?', 'CEO AFRAID OF A CAT', 'STATUE BUDGET', 'NEW CEO IS 30 CM TALL',
];

interface Held { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; age: number; side: number }

export interface PaperView {
  show(paper: Paper): void;
  /** A director picks this one up and reads it. */
  lift(paper: Paper, to: THREE.Vector3): void;
  reset(): void;
  update(dt: number, papers: readonly Paper[], ring: { x: number; z: number; hot: boolean; visible: boolean }): void;
}

export function buildPapers(kit: Kit, scene: THREE.Scene, shop: Shop): PaperView {
  const pages: THREE.Material[] = [];
  const reports: THREE.Material[] = [];
  for (let i = 0; i < AGENDA_ITEMS; i += 1) {
    const headline = HEADLINES[i % HEADLINES.length];
    pages.push(shop.printed(agendaPaper(kit, headline, i + 1, false)));
    reports.push(shop.printed(agendaPaper(kit, headline, i + 1, true)));
  }
  const edge = shop.smooth(0xf6f1e2, 0.85);
  const cover = shop.smooth(0xffcf4a, 0.7);
  const page = new THREE.BoxGeometry(1.12, 0.03, 1.46);
  const stack = new THREE.BoxGeometry(1.2, 0.26, 1.56);
  const meshes: THREE.Mesh[] = [];
  for (let i = 0; i < PAPER_SLOTS; i += 1) {
    const mesh = put(scene, page, [edge, edge, pages[0], edge, edge, edge]);
    mesh.visible = false;
    meshes.push(mesh);
  }
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false });
  const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.74, 40).rotateX(-Math.PI / 2), ringMaterial);
  scene.add(ringMesh);

  const held: Held[] = [];
  let clock = 0;
  return {
    show(paper) {
      const mesh = meshes[paper.slot];
      const side = paper.report ? cover : edge;
      mesh.geometry = paper.report ? stack : page;
      mesh.material = [side, side, (paper.report ? reports : pages)[paper.item], side, side, side];
    },
    lift(paper, to) {
      const mesh = put(scene, meshes[paper.slot].geometry, meshes[paper.slot].material);
      held.push({ mesh, from: new THREE.Vector3(paper.x, TABLE_Y + 0.05, paper.z), to, age: 0, side: Math.sign(to.x) });
    },
    reset() { for (const h of held) scene.remove(h.mesh); held.length = 0; for (const mesh of meshes) mesh.visible = false; },
    update(dt, papers, ring) {
      clock += dt;
      for (const paper of papers) {
        const mesh = meshes[paper.slot];
        mesh.visible = paper.live;
        if (!paper.live) continue;
        const jolt = paper.knock > 0 ? Math.sin(paper.knock * 60) * 0.12 : 0;
        mesh.position.set(paper.x + jolt, TABLE_Y + (paper.report ? 0.14 : 0.03) + Math.abs(jolt), paper.z);
        mesh.rotation.y = paper.turn + jolt;
      }
      for (let i = held.length - 1; i >= 0; i -= 1) {
        const h = held[i];
        h.age += dt;
        if (h.age > 1.95) { scene.remove(h.mesh); held.splice(i, 1); continue; }
        const t = 1 - Math.pow(1 - Math.min(1, h.age / 0.3), 3);
        h.mesh.position.lerpVectors(h.from, h.to, t);
        // Held up to the face, printed side half toward us so the damage can be seen.
        h.mesh.rotation.set(t * 1.15, 0, t * -h.side * 0.35);
      }
      ringMesh.visible = ring.visible;
      ringMesh.position.set(ring.x, TABLE_Y + 0.05, ring.z);
      const pulse = kit.reducedMotion ? 1 : 1 + Math.sin(clock * 16) * 0.06;
      ringMesh.scale.setScalar(ring.hot ? 1.18 * pulse : 1);
      ringMaterial.color.setHex(ring.hot ? 0xffe14a : 0xffffff);
      ringMaterial.opacity = ring.hot ? 1 : 0.38;
    },
  };
}
