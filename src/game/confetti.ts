// Shredded agenda, feathers and party paper: one pool of small tumbling squares.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { TABLE_HALF_WIDTH, TABLE_Y } from './tuning';

const PARTY: readonly number[] = [0xe3263a, 0xffd23f, 0x2e9c8f, 0x4a7fe0, 0xffffff, 0xf08ab0];

export class Confetti {
  readonly mesh: THREE.InstancedMesh;
  private readonly at: Float32Array;
  private readonly speed: Float32Array;
  private readonly life: Float32Array;
  private readonly spin: Float32Array;
  private cursor = 0;
  private readonly dummy = new THREE.Object3D();
  private readonly colour = new THREE.Color();

  constructor(private kit: Kit, private count: number) {
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.17, 0.12), material, count);
    this.mesh.frustumCulled = false;
    this.at = new Float32Array(count * 3);
    this.speed = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.spin = new Float32Array(count);
    this.colour.setHex(0xffffff);
    this.dummy.scale.setScalar(0);
    this.dummy.updateMatrix();
    for (let i = 0; i < count; i += 1) { this.mesh.setColorAt(i, this.colour); this.mesh.setMatrixAt(i, this.dummy.matrix); }
  }

  burst(x: number, y: number, z: number, amount: number, force: number, colours: readonly number[] = PARTY): void {
    const share = (this.kit.reducedMotion ? 0.34 : 1) * (this.kit.quality === 'low' ? 0.4 : this.kit.quality === 'medium' ? 0.75 : 1);
    const total = Math.ceil(amount * share);
    for (let n = 0; n < total; n += 1) {
      const i = this.cursor;
      this.cursor = (this.cursor + 1) % this.count;
      const angle = Math.random() * Math.PI * 2;
      const out = Math.random() * force;
      this.at[i * 3] = x + Math.cos(angle) * 0.3;
      this.at[i * 3 + 1] = y + 0.1;
      this.at[i * 3 + 2] = z + Math.sin(angle) * 0.3;
      this.speed[i * 3] = Math.cos(angle) * out;
      this.speed[i * 3 + 1] = force * (0.6 + Math.random() * 0.8);
      this.speed[i * 3 + 2] = Math.sin(angle) * out;
      this.life[i] = 0.9 + Math.random() * 0.9;
      this.spin[i] = Math.random() * 20 - 10;
      this.colour.setHex(colours[Math.floor(Math.random() * colours.length)]);
      this.mesh.setColorAt(i, this.colour);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt: number): void {
    for (let i = 0; i < this.count; i += 1) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      const drag = Math.exp(-dt * 1.6);
      for (let axis = 0; axis < 3; axis += 1) {
        this.speed[i * 3 + axis] *= drag;
        this.at[i * 3 + axis] += this.speed[i * 3 + axis] * dt;
      }
      this.speed[i * 3 + 1] -= 9 * dt;
      const ground = Math.abs(this.at[i * 3]) < TABLE_HALF_WIDTH ? TABLE_Y + 0.03 : 0.03;
      const lying = this.at[i * 3 + 1] <= ground;
      if (lying) { this.at[i * 3 + 1] = ground; this.speed[i * 3 + 1] = 0; this.spin[i] *= 0.8; }
      this.dummy.position.set(this.at[i * 3], this.at[i * 3 + 1], this.at[i * 3 + 2]);
      if (lying) this.dummy.rotation.set(-Math.PI / 2, 0, i); else this.dummy.rotation.set(this.life[i] * this.spin[i], i, this.life[i] * this.spin[i] * 0.7);
      this.dummy.scale.setScalar(Math.max(0, Math.min(1, this.life[i] * 3)));
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
