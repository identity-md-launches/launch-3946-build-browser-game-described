// Shouted words over the scene: what a peck did, what a director just read,
// and the last five seconds. Placed inside the room the kit leaves free.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { DISPLAY, pen } from './textures';

interface Shout { text: string; at: THREE.Vector3; age: number; life: number; size: number; colour: string; tilt: number }

const INK = '#17181c';

export class Overlay {
  private readonly shouts: Shout[] = [];
  private readonly ctx: CanvasRenderingContext2D;
  private readonly spot = new THREE.Vector3();
  private dirty = false;

  constructor(private kit: Kit, private camera: THREE.PerspectiveCamera) { this.ctx = pen(kit.hud.canvas); }

  shout(text: string, x: number, y: number, z: number, colour: string, size = 1, life = 0.8): void {
    if (this.shouts.length > 5) this.shouts.shift();
    this.shouts.push({ text, at: new THREE.Vector3(x, y, z), age: 0, life, size, colour, tilt: (Math.random() - 0.5) * 0.24 });
  }

  clear(): void {
    this.shouts.length = 0;
    if (this.dirty) this.ctx.clearRect(0, 0, this.kit.hud.canvas.width, this.kit.hud.canvas.height);
    this.dirty = false;
  }

  /** `prompt` hangs over the next paper while the player is still learning; `count` is the last seconds. */
  draw(dt: number, prompt: { text: string; x: number; y: number; z: number; hot: boolean } | null, count: number): void {
    const { ctx } = this;
    const layout = this.kit.hud.layout();
    ctx.clearRect(0, 0, layout.width, layout.height);
    this.dirty = true;
    const { free } = layout;
    const unit = Math.max(20, Math.min(46, Math.min(free.right - free.left, (free.bottom - free.top) * 1.3) * 0.075));

    if (count > 0) this.word(String(count), (free.left + free.right) / 2, free.top + unit * 1.5, unit * 2.4, '#ffe14a', 0, 1);
    for (let i = this.shouts.length - 1; i >= 0; i -= 1) {
      const s = this.shouts[i];
      s.age += dt;
      if (s.age >= s.life) { this.shouts.splice(i, 1); continue; }
      const t = s.age / s.life;
      const pop = this.kit.reducedMotion ? 1 : t < 0.14 ? 0.5 + (t / 0.14) * 0.72 : 1.22 - Math.min(1, (t - 0.14) / 0.12) * 0.22;
      const p = this.project(s.at.x, s.at.y + (this.kit.reducedMotion ? 0.3 : t * 0.9), s.at.z, layout.width, layout.height);
      this.word(s.text, p.x, p.y, unit * s.size * pop, s.colour, s.tilt, t > 0.75 ? (1 - t) * 4 : 1);
    }
    if (prompt) {
      // Below the paper, or above it while there is no room below, so its headline can always be read.
      const below = this.project(prompt.x, prompt.y, prompt.z + 0.8, layout.width, layout.height).y + unit * 1.1;
      const fits = below + unit < free.bottom;
      const p = this.project(prompt.x, prompt.y, prompt.z - (fits ? 0 : 0.8), layout.width, layout.height);
      this.word(prompt.text, p.x, fits ? below : p.y - unit * 0.9, unit * (prompt.hot ? 1.35 : 0.95), prompt.hot ? '#ffe14a' : '#ffffff', 0, 1);
    }
  }

  private project(x: number, y: number, z: number, width: number, height: number): THREE.Vector3 {
    this.spot.set(x, y, z).project(this.camera);
    this.spot.set((this.spot.x * 0.5 + 0.5) * width, (0.5 - this.spot.y * 0.5) * height, 0);
    return this.spot;
  }

  /** One outlined word, shrunk and shifted until it stands wholly in the free part of the view. */
  private word(text: string, x: number, y: number, size: number, colour: string, tilt: number, alpha: number): void {
    const { ctx } = this;
    const { free } = this.kit.hud.layout();
    const margin = 8;
    ctx.font = `900 ${Math.round(size)}px ${DISPLAY}`;
    let wide = ctx.measureText(text).width + size * 0.3;
    const room = free.right - free.left - margin * 2;
    let fitted = size;
    if (wide > room) { fitted = size * room / wide; wide = room; ctx.font = `900 ${Math.floor(fitted)}px ${DISPLAY}`; }
    const halfW = wide / 2 * Math.cos(tilt) + fitted / 2 * Math.abs(Math.sin(tilt));
    const halfH = fitted * 0.62 + wide / 2 * Math.abs(Math.sin(tilt));
    if (halfH * 2 > free.bottom - free.top) return;
    const cx = Math.max(free.left + margin + halfW, Math.min(free.right - margin - halfW, x));
    const cy = Math.max(free.top + halfH, Math.min(free.bottom - halfH, y));
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = fitted * 0.26;
    ctx.strokeStyle = INK;
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = colour;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
}
