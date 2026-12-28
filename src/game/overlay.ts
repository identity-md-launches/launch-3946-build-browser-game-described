// Shouted words over the scene: what a peck did, what a director just read,
// the headline of the moment, and the last five seconds. Placed inside the room the kit leaves free.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { DISPLAY, pen } from './textures';

interface Shout { text: string; at: THREE.Vector3; age: number; life: number; size: number; colour: string; tilt: number; tag: string; lean: number }

interface Banner { text: string; colour: string; life: number; age: number; size: number }

const INK = '#17181c';
/** A headline stands at least this long before the next one may push it off. */
const BANNER_LEAST = 0.75;

export class Overlay {
  private readonly shouts: Shout[] = [];
  private readonly banners: Banner[] = [];
  private readonly ctx: CanvasRenderingContext2D;
  private readonly spot = new THREE.Vector3();
  private dirty = false;

  constructor(private kit: Kit, private camera: THREE.PerspectiveCamera) { this.ctx = pen(kit.hud.canvas); }

  /** `lean` 1 starts the word at its place and -1 ends it there, so a long one never reaches back over the pigeon. */
  shout(text: string, x: number, y: number, z: number, colour: string, size = 1, life = 0.8, tag = '', lean = 0): void {
    // Words with a tag take the place of the last one with it, so quick pecks never pile up.
    const old = tag ? this.shouts.findIndex((s) => s.tag === tag) : -1;
    if (old >= 0) this.shouts.splice(old, 1);
    if (this.shouts.length > 7) this.shouts.shift();
    this.shouts.push({ text, at: new THREE.Vector3(x, y, z), age: 0, life, size, colour, tilt: (Math.random() - 0.5) * 0.24, tag, lean });
  }

  /** Keeps the word with this tag beside something that moves. */
  carry(tag: string, x: number, z: number): void {
    const word = this.shouts.find((s) => s.tag === tag);
    if (word) word.at.set(x, word.at.y, z);
  }

  /** One headline at a time across the top, in the biggest letters that fit. A loud one clears the queue. */
  banner(text: string, colour: string, life = 1.5, loud = false, size = 1): void {
    if (loud) this.banners.length = 0;
    else if (this.banners.length > 1) this.banners.pop();
    this.banners.push({ text, colour, life, age: 0, size });
  }

  clear(): void {
    this.shouts.length = 0;
    this.banners.length = 0;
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

    const under = this.headline(dt, unit);
    // Upright there is bare wall over the pigeon. In a wide view its face is there, so the count stands to the right.
    if (count > 0) this.word(String(count), free.left + (free.right - free.left) * (layout.shape === 'upright' ? 0.5 : 0.84), under + unit * 1.5, unit * 2.4, '#ffe14a', 0, 1);
    for (let i = this.shouts.length - 1; i >= 0; i -= 1) {
      const s = this.shouts[i];
      s.age += dt;
      if (s.age >= s.life) { this.shouts.splice(i, 1); continue; }
      const t = s.age / s.life;
      const pop = this.kit.reducedMotion ? 1 : t < 0.14 ? 0.5 + (t / 0.14) * 0.72 : 1.22 - Math.min(1, (t - 0.14) / 0.12) * 0.22;
      const p = this.project(s.at.x, s.at.y + (this.kit.reducedMotion ? 0.3 : t * 0.9), s.at.z, layout.width, layout.height);
      this.word(s.text, p.x, p.y, unit * s.size * pop, s.colour, s.tilt, t > 0.75 ? (1 - t) * 4 : 1, s.lean);
    }
    // Nothing to point at until the paper is in view.
    if (prompt && this.project(prompt.x, prompt.y, prompt.z, layout.width, layout.height).y < free.bottom) {
      // Below the paper, or above it while there is no room below, so its headline can always be read.
      const below = this.project(prompt.x, prompt.y, prompt.z + 0.8, layout.width, layout.height).y + unit * 1.1;
      const fits = below + unit < free.bottom;
      const p = this.project(prompt.x, prompt.y, prompt.z - (fits ? 0 : 0.8), layout.width, layout.height);
      this.word(prompt.text, p.x, fits ? below : p.y - unit * (prompt.hot ? 1.3 : 0.9), unit * (prompt.hot ? 1.35 : 0.95), prompt.hot ? '#ffe14a' : '#ffffff', 0, 1);
    }
  }

  /** Draws the banner that is up and returns the height it reaches down to. */
  private headline(dt: number, unit: number): number {
    const { free } = this.kit.hud.layout();
    const now = this.banners[0];
    if (!now) return free.top;
    now.age += dt;
    if (now.age >= now.life || (this.banners.length > 1 && now.age > BANNER_LEAST)) { this.banners.shift(); return free.top; }
    const { ctx } = this;
    const room = free.right - free.left - 24;
    const wide = (line: string): number => { ctx.font = `900 100px ${DISPLAY}`; return ctx.measureText(line).width / 100 + 0.3; };
    // One line, or two of about the same length where the view is narrow.
    let lines = [now.text];
    if (now.size >= 1 && room / wide(now.text) < unit * 1.9 && now.text.includes(' ')) {
      const words = now.text.split(' ');
      let best = Infinity;
      for (let cut = 1; cut < words.length; cut += 1) {
        const pair = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
        const widest = Math.max(wide(pair[0]), wide(pair[1]));
        if (widest < best) { best = widest; lines = pair; }
      }
    }
    const size = Math.min(unit * 2.3 * now.size, room / Math.max(...lines.map(wide)), (free.bottom - free.top) * 0.2);
    const t = now.age;
    // Lands from close up, holds, and leaves upward.
    const calm = this.kit.reducedMotion;
    const slam = calm ? 1 : t < 0.12 ? 1.7 - (t / 0.12) * 0.75 : 0.95 + Math.min(1, (t - 0.12) / 0.1) * 0.05;
    const left = now.life - t;
    const lift = calm ? 0 : Math.max(0, 1 - left / 0.16) * size;
    lines.forEach((line, i) => this.word(line, (free.left + free.right) / 2, free.top + size * (0.8 + i * 1.08) - lift, size * slam, now.colour, calm ? 0 : (i ? 0.022 : -0.022), Math.min(1, t / 0.06, left / 0.16)));
    return free.top + size * (0.5 + lines.length * 1.05);
  }

  private project(x: number, y: number, z: number, width: number, height: number): THREE.Vector3 {
    this.spot.set(x, y, z).project(this.camera);
    this.spot.set((this.spot.x * 0.5 + 0.5) * width, (0.5 - this.spot.y * 0.5) * height, 0);
    return this.spot;
  }

  /** One outlined word, shrunk and shifted until it stands wholly in the free part of the view. */
  private word(text: string, x: number, y: number, size: number, colour: string, tilt: number, alpha: number, lean = 0): void {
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
    const cx = Math.max(free.left + margin + halfW, Math.min(free.right - margin - halfW, x + lean * halfW));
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
