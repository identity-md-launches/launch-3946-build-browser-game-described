// The board: six humans who have not noticed. They watch the pigeon, clap
// harder with every peck, and now and then one of them gets to read a paper.
import * as THREE from 'three';
import { fuse, put, stretch, type Shop } from './materials';
import { TABLE_Y } from './tuning';

export interface Board {
  /** Sends a paper to the director nearest the head of the table on that side. Returns where it is held. */
  read(side: number): THREE.Vector3;
  /** Just over the head of somebody who is clapping, for the word that goes with it. `side` is -1 or 1, or 0 for either. */
  clapper(side: number): THREE.Vector3;
  reset(): void;
  update(dt: number, state: BoardState): void;
}

export interface BoardState {
  applause: number;
  /** 0 to 4: how far the year has got out of hand. Bigger hands, bigger heads, feet off the floor. */
  mania: number;
  /** What everyone is looking at. */
  lookX: number;
  lookZ: number;
  /** On their feet at the end of a perfect meeting. */
  standing: boolean;
  /** Security is here: hands down, mouths open. */
  shocked: boolean;
}

interface Look { suit: number; skin: number; hair: number; tie: number; style: 'flat' | 'bun' | 'bald' | 'tall' | 'bob' | 'sides'; glasses: boolean; moustache: boolean }

const PEOPLE: readonly Look[] = [
  { suit: 0x34507e, skin: 0xe9b48f, hair: 0x5a3b22, tie: 0xf2b632, style: 'bald', glasses: true, moustache: true },
  { suit: 0x7a3358, skin: 0x9b6242, hair: 0x1d1716, tie: 0xf4e7d3, style: 'bun', glasses: true, moustache: false },
  { suit: 0x3f6b4d, skin: 0xf3c9a6, hair: 0xd8d5cf, tie: 0xd9472f, style: 'sides', glasses: false, moustache: true },
  { suit: 0x4b4660, skin: 0xc98a5f, hair: 0x2b1c14, tie: 0x5bc0c9, style: 'tall', glasses: false, moustache: false },
  { suit: 0x9a5a2c, skin: 0xf0c4a2, hair: 0xc8542b, tie: 0x2e4f8f, style: 'bob', glasses: true, moustache: false },
  { suit: 0x2f3a48, skin: 0x7b4a30, hair: 0x161211, tie: 0xe87fa5, style: 'flat', glasses: false, moustache: true },
];

const SEATS: ReadonlyArray<readonly [number, number]> = [[-3.45, -3.7], [3.45, -3.7], [-3.6, -1.5], [3.6, -1.5], [-3.75, 0.9], [3.75, 0.9]];
const READ_TIME = 1.9;

interface Person {
  group: THREE.Group;
  head: THREE.Group;
  brows: THREE.Mesh[];
  mouth: THREE.Mesh;
  hands: THREE.Mesh[];
  arms: THREE.Mesh[];
  face: number;
  phase: number;
  pace: number;
  reading: number;
  rise: number;
  side: number;
}

export function buildBoard(scene: THREE.Scene, shop: Shop): Board {
  const white = shop.smooth(0xffffff, 0.6);
  const black = shop.smooth(0x15161a, 0.4);
  const chairMaterial = shop.smooth(0x54424a, 0.5);
  const shoulder = new THREE.Vector3();
  const hand = new THREE.Vector3();

  const people = PEOPLE.map((look, i): Person => {
    const [x, z] = SEATS[i];
    const side = Math.sign(x);
    const suit = shop.cloth(look.suit);
    const skin = shop.smooth(look.skin, 0.65);
    const hair = shop.cloth(look.hair);
    const chair = new THREE.Group();
    chair.position.set(x + side * 0.35, 0, z);
    chair.rotation.y = -side * Math.PI / 2;
    put(chair, new THREE.BoxGeometry(1.25, 1.9, 0.18), chairMaterial, 0, 1.7, -0.45);
    put(chair, new THREE.BoxGeometry(1.2, 0.2, 1.1), chairMaterial, 0, 0.85, 0);
    put(chair, new THREE.CylinderGeometry(0.1, 0.4, 0.8, 10), chairMaterial, 0, 0.4, 0);
    scene.add(chair);

    // Built facing +z, then turned to face the table and a little toward the chair.
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const face = -side * Math.PI / 2;
    group.rotation.y = face + side * 0.5;
    put(group, new THREE.CapsuleGeometry(0.52, 0.75, 6, 16), suit, 0, 1.65, 0).scale.z = 0.78;
    const shirt = put(group, new THREE.ConeGeometry(0.2, 0.6, 3), white, 0, 2.02, 0.34);
    shirt.rotation.set(-0.12, 0, Math.PI);
    shirt.scale.z = 0.4;
    const tie = put(group, new THREE.BoxGeometry(0.11, 0.55, 0.05), shop.smooth(look.tie, 0.5), 0, 1.96, 0.43);
    tie.rotation.x = -0.1;

    const head = new THREE.Group();
    head.position.set(0, 2.78, 0.05);
    group.add(head);
    put(group, new THREE.CylinderGeometry(0.15, 0.18, 0.3, 12), skin, 0, 2.38, 0.02);
    const skull = put(head, new THREE.SphereGeometry(0.42, 22, 18), skin);
    skull.scale.set(0.92, 1.08, 0.95);
    put(head, new THREE.SphereGeometry(0.075, 10, 8), skin, 0, -0.03, 0.42);
    for (const s of [-1, 1]) put(head, new THREE.SphereGeometry(0.09, 8, 8), skin, s * 0.39, -0.02, 0);
    const brows: THREE.Mesh[] = [];
    for (const s of [-1, 1]) {
      put(head, new THREE.SphereGeometry(0.075, 12, 10), white, s * 0.15, 0.06, 0.35);
      put(head, new THREE.SphereGeometry(0.036, 10, 8), black, s * 0.15, 0.06, 0.415);
      brows.push(put(head, new THREE.BoxGeometry(0.17, 0.045, 0.05), hair, s * 0.15, 0.2, 0.38));
      if (look.glasses) put(head, new THREE.TorusGeometry(0.115, 0.018, 6, 18), black, s * 0.15, 0.06, 0.41);
    }
    const mouth = put(head, new THREE.SphereGeometry(0.09, 12, 8), black, 0, -0.21, 0.35);
    mouth.scale.set(1, 0.4, 0.4);
    if (look.moustache) put(head, new THREE.CapsuleGeometry(0.045, 0.2, 4, 8).rotateZ(Math.PI / 2), hair, 0, -0.13, 0.4);

    const cap = (r: number, length: number, y: number, back: number): THREE.Mesh => {
      const top = put(head, new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, length), hair, 0, y, back);
      top.rotation.x = -0.35;
      return top;
    };
    if (look.style === 'flat') cap(0.46, 1.35, 0.03, -0.02);
    if (look.style === 'tall') { cap(0.46, 1.3, 0.03, -0.02); put(head, new THREE.CylinderGeometry(0.36, 0.3, 0.4, 16), hair, 0, 0.55, -0.04); }
    if (look.style === 'bun') { cap(0.46, 1.5, 0.03, -0.03); put(head, new THREE.SphereGeometry(0.22, 14, 10), hair, 0, 0.58, -0.12); }
    if (look.style === 'bob') { cap(0.48, 1.45, 0.03, -0.03); for (const s of [-1, 1]) put(head, new THREE.CapsuleGeometry(0.14, 0.42, 4, 10), hair, s * 0.4, -0.14, -0.08); }
    if (look.style === 'sides' || look.style === 'bald') for (const s of [-1, 1]) put(head, new THREE.SphereGeometry(0.17, 12, 10), hair, s * 0.36, 0.1, -0.12).scale.set(0.6, 1, 1.2);

    fuse(chair);
    fuse(group);
    fuse(head, [...brows, mouth]);
    const hands: THREE.Mesh[] = [];
    const arms: THREE.Mesh[] = [];
    for (let h = 0; h < 2; h += 1) {
      arms.push(put(group, new THREE.CylinderGeometry(0.12, 0.15, 1, 10), suit));
      const palm = put(group, new THREE.SphereGeometry(0.17, 12, 10), skin);
      palm.scale.set(0.6, 1.1, 1);
      hands.push(palm);
    }
    scene.add(group);
    return { group, head, brows, mouth, hands, arms, face, phase: i * 1.7, pace: 0.9 + (i % 3) * 0.12, reading: 0, rise: 0, side };
  });

  return {
    read(side) {
      const near = people.filter((p) => p.side === (side < 0 ? -1 : 1));
      const person = near.find((p) => p.reading <= 0) ?? near[0];
      person.reading = READ_TIME;
      return new THREE.Vector3(person.group.position.x - person.side * 0.95, TABLE_Y + 1.2, person.group.position.z + 0.3);
    },
    clapper(side) {
      const some = side === 0 ? people : people.filter((p) => p.side === side);
      const person = some[Math.floor(Math.random() * some.length)];
      return new THREE.Vector3(person.group.position.x, 3.5 + person.group.position.y, person.group.position.z);
    },
    reset() { for (const person of people) { person.reading = 0; person.rise = 0; } },
    update(dt, state) {
      for (const person of people) {
        person.reading = Math.max(0, person.reading - dt);
        const reading = person.reading > 0;
        const energy = state.shocked || reading ? 0 : state.applause;
        person.phase += dt * person.pace * (5 + energy * 24);
        // On their feet by the third quarter, off the floor by the fifth: there is no gravity in space.
        const floating = Math.max(0, state.mania - 3);
        const up = state.shocked ? 0 : Math.max(state.standing ? 0.55 : 0, Math.min(3, state.mania) * 0.18) + floating * (0.55 + Math.sin(person.phase * 0.07 + person.pace * 9) * 0.3);
        person.rise += (up - person.rise) * Math.min(1, dt * 7);
        person.group.position.y = person.rise + Math.abs(Math.sin(person.phase * 0.5)) * (0.1 + state.mania * 0.05) * energy;
        person.group.rotation.z = person.side * floating * (state.shocked ? 0 : 0.16 + Math.sin(person.phase * 0.05 + person.pace * 5) * 0.14);
        person.head.scale.setScalar(1 + state.mania * 0.07);

        // Heads follow the pigeon. That is all the suspicion they have.
        const toX = state.lookX - person.group.position.x;
        const toZ = state.lookZ - person.group.position.z;
        const want = Math.atan2(toX, toZ) - person.group.rotation.y;
        const turn = Math.atan2(Math.sin(want), Math.cos(want));
        const aim = Math.max(-1.1, Math.min(1.1, turn));
        person.head.rotation.y += (aim - person.head.rotation.y) * Math.min(1, dt * 8);
        person.head.rotation.x = reading ? 0.12 : Math.sin(person.phase * 0.5) * 0.09 * energy;
        person.head.rotation.z = Math.sin(person.phase * 0.25) * 0.12 * energy;

        const alarmed = state.shocked || reading;
        for (const brow of person.brows) brow.position.y += ((alarmed ? 0.33 : 0.2 + energy * 0.05) - brow.position.y) * Math.min(1, dt * 14);
        person.mouth.scale.y += ((alarmed ? 1.25 : 0.3 + energy * 0.7) - person.mouth.scale.y) * Math.min(1, dt * 12);

        const clapping = energy > 0.02;
        const swing = clapping ? Math.abs(Math.sin(person.phase)) : 0;
        person.hands.forEach((palm, h) => {
          const s = h ? 1 : -1;
          if (reading) hand.set(s * 0.42, 2.45, 0.8);
          else if (clapping) hand.set(s * (0.1 + state.mania * 0.03 + swing * (0.16 + energy * 0.4)), 1.98 + energy * 0.45, 0.82);
          else hand.set(s * 0.42, TABLE_Y + 0.14, 0.75);
          const grown = 1 + state.mania * 0.4;
          palm.scale.set(0.6 * grown, 1.1 * grown, grown);
          palm.position.lerp(hand, clapping ? Math.min(1, dt * 40) : Math.min(1, dt * 12));
          shoulder.set(s * 0.5, 2.08, 0.05);
          stretch(person.arms[h], shoulder, palm.position);
        });
      }
    },
  };
}
