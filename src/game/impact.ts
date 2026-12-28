// The answer to a peck on the table itself: a ring that runs outward from the
// beak and a flash of lamplight where it came down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { TABLE_Y } from './tuning';

const RINGS = 6;
const RING_LIFE = 0.34;

interface Wave { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number; size: number }

export class Impact {
  private readonly waves: Wave[] = [];
  private readonly light = new THREE.PointLight(0xffe9a8, 0, 9, 1.6);
  private next = 0;
  private glow = 0;

  constructor(private kit: Kit, scene: THREE.Scene) {
    const ring = new THREE.RingGeometry(0.8, 1, 44).rotateX(-Math.PI / 2);
    for (let i = 0; i < RINGS; i += 1) {
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
      const mesh = new THREE.Mesh(ring, material);
      mesh.visible = false;
      scene.add(mesh);
      this.waves.push({ mesh, material, age: RING_LIFE, size: 1 });
    }
    scene.add(this.light);
  }

  hit(x: number, z: number, size: number, colour: number, bright: number): void {
    const wave = this.waves[this.next];
    this.next = (this.next + 1) % RINGS;
    wave.age = 0;
    wave.size = size;
    wave.material.color.setHex(colour);
    wave.mesh.position.set(x, TABLE_Y + 0.11 + this.next * 0.004, z);
    this.light.position.set(x, TABLE_Y + 0.9, z + 0.6);
    this.light.color.setHex(colour);
    this.glow = Math.max(this.glow, bright * (this.kit.reducedMotion ? 0.25 : 1));
  }

  update(dt: number): void {
    for (const wave of this.waves) {
      wave.age += dt;
      const t = wave.age / RING_LIFE;
      wave.mesh.visible = t < 1;
      if (t >= 1) continue;
      wave.mesh.scale.setScalar(wave.size * (0.5 + 1.9 * (1 - Math.pow(1 - t, 2))));
      wave.material.opacity = 0.9 * (1 - t);
    }
    // Fades slowly enough that quick pecks run together into a glow, not a strobe.
    this.glow *= Math.exp(-dt * 5);
    this.light.intensity = this.glow;
  }
}
