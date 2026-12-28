// The agenda papers on the table, the ones a director has picked up, and the
// ring that shows where a peck would land.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { put, type Shop } from './materials';
import { ITEMS_A_QUARTER, PAPER_SLOTS, type Paper } from './meeting';
import { agendaPaper, annualReport } from './textures';
import { ANNUAL_PECKS, TABLE_Y } from './tuning';

/** What the board must never find out, ITEMS_A_QUARTER lines for each quarter. The author stops being subtle. */
const HEADLINES: readonly string[] = [
  'IS THE CEO A BIRD?', 'CEO HAS NO HANDS', 'EGG FOUND IN CHAIR', 'FEATHERS IN PRINTER',
  'WHO BOUGHT 9 TONS OF SEED?', 'CEO ATE MY LUNCH', 'COO IS NOT A SPEECH', 'WHO DID THIS TO MY CAR?',
  'CEO IS GETTING BIGGER', 'CEO AFRAID OF A CAT', 'WHY TWO HATS?', 'STATUE BUDGET',
  'THAT IS NOT A NOSE', 'IT IS ON THE TABLE', 'WHY ARE WE FLYING?', 'BIRD BIRD BIRD',
  'IT IS A PIGEON', 'PLEASE READ THIS', 'LOOK UP, KAREN', 'PIGEON!!!',
];
/** One big report for each quarter. */
const REPORTS: readonly string[] = ['BIRD REPORT', 'SEED SPENDING', 'HAT AUDIT', 'EGG FORECAST', 'BIRD REPORT 2'];

interface Held { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; age: number; side: number }

export interface PaperView {
  show(paper: Paper): void;
  /** A director picks this one up and reads it. */
  lift(paper: Paper, to: THREE.Vector3): void;
  reset(): void;
  update(dt: number, papers: readonly Paper[], ring: { x: number; z: number; size: number; hot: boolean; visible: boolean }): void;
}

export function buildPapers(kit: Kit, scene: THREE.Scene, shop: Shop): PaperView {
  const pages: THREE.Material[] = [];
  const reports: THREE.Material[] = [];
  HEADLINES.forEach((headline, i) => pages.push(shop.printed(agendaPaper(kit, headline, i + 1, false))));
  REPORTS.forEach((headline, i) => reports.push(shop.printed(agendaPaper(kit, headline, i + 1, true))));
  const annual = shop.printed(annualReport(kit));
  const edge = shop.smooth(0xf6f1e2, 0.85);
  const cover = shop.smooth(0xffcf4a, 0.7);
  const page = new THREE.BoxGeometry(1.12, 0.03, 1.46);
  const stack = new THREE.BoxGeometry(1.2, 0.26, 1.56);
  // Its near edge lies where a page's would, and the rest of it goes on a long way behind.
  const tome = new THREE.BoxGeometry(4.5, 1, 3.1).translate(0, 0.5, 0.82);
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
      const quarter = Math.floor(paper.item / ITEMS_A_QUARTER);
      const top = paper.annual ? annual : paper.report ? reports[quarter] : pages[paper.item];
      mesh.geometry = paper.annual ? tome : paper.report ? stack : page;
      mesh.material = [side, side, top, side, side, side];
      mesh.scale.setScalar(paper.scale);
    },
    lift(paper, to) {
      const mesh = put(scene, meshes[paper.slot].geometry, meshes[paper.slot].material);
      mesh.scale.setScalar(paper.annual ? 0.4 : paper.scale);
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
        // Each slot lies a hair above the last, so overlapping pages never flicker.
        const lie = paper.annual ? 0.01 : (paper.report ? 0.14 : 0.03) * paper.scale + paper.slot * 0.003;
        mesh.position.set(paper.x + jolt, TABLE_Y + lie + Math.abs(jolt), paper.z);
        // Every peck takes pages off the annual report.
        if (paper.annual) mesh.scale.set(1, 0.12 + 0.75 * paper.pecks / ANNUAL_PECKS, 1);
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
      ringMesh.scale.setScalar(ring.size * (ring.hot ? 1.18 * pulse : 1));
      ringMaterial.color.setHex(ring.hot ? 0xffe14a : 0xffffff);
      ringMaterial.opacity = ring.hot ? 1 : 0.38;
    },
  };
}
