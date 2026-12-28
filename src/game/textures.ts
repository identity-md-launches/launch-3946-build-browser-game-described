// Every surface and every printed word in the boardroom is painted here, in
// code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export const DISPLAY = '"Arial Black", "Helvetica Neue", Impact, sans-serif';

/** Small repeatable random number generator, so the room is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pen(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No 2D canvas');
  return ctx;
}

function finish(canvas: HTMLCanvasElement, colour: boolean, repeatX = 0, repeatY = 0): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeatX > 0) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeatX, repeatY);
  }
  texture.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Grey speckle for bump maps: cloth, feathers, plaster, carpet. */
export function grain(kit: Kit, seed: number, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = pen(canvas);
  const rand = makeRng(seed);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2600; i += 1) {
    const v = Math.floor(70 + rand() * 120);
    ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
    ctx.fillRect(rand() * 128, rand() * 128, 1 + rand() * 3, 1 + rand() * 2);
  }
  return finish(canvas, false, repeatX, repeatY);
}

export function wood(kit: Kit, base: string, dark: string, seed: number, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const ctx = pen(canvas);
  const rand = makeRng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = dark;
  for (let i = 0; i < 90; i += 1) {
    const x = rand() * 512;
    const sway = 4 + rand() * 12;
    ctx.globalAlpha = 0.08 + rand() * 0.2;
    ctx.lineWidth = 1 + rand() * 4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + sway, 170, x - sway, 340, x, 512);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finish(canvas, true, repeatX, repeatY);
}

export function carpet(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = pen(canvas);
  const rand = makeRng(8);
  ctx.fillStyle = '#2c5a63';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#3a727b';
  for (let y = 0; y < 4; y += 1) for (let x = 0; x < 4; x += 1) {
    ctx.beginPath();
    ctx.arc(x * 64 + (y % 2 ? 32 : 0) + 16, y * 64 + 32, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 5000; i += 1) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.07)';
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }
  return finish(canvas, true, 7, 7);
}

/** What the window looks onto, as a strip four windows tall: the city, then sky, then space with a moon. */
export const SKY_STORIES = 4;
export function skyline(kit: Kit): THREE.CanvasTexture {
  const size = 384;
  const tall = size * SKY_STORIES;
  const canvas = kit.canvas2d(size, tall);
  const ctx = pen(canvas);
  const rand = makeRng(21);
  const sky = ctx.createLinearGradient(0, 0, 0, tall);
  sky.addColorStop(0, '#0c1030');
  sky.addColorStop(0.3, '#1b2a66');
  sky.addColorStop(0.55, '#4a8fd6');
  sky.addColorStop(0.75, '#5fb6ea');
  sky.addColorStop(1, '#d9f0f7');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, size, tall);
  for (let i = 0; i < 130; i += 1) {
    const y = rand() * size * 1.6;
    ctx.fillStyle = `rgba(255,255,255,${1 - y / (size * 1.7)})`;
    ctx.fillRect(rand() * size, y, 2 + rand() * 3, 2 + rand() * 3);
  }
  ctx.fillStyle = '#f4efd8';
  ctx.beginPath();
  ctx.arc(size * 0.6, size * 0.45, 92, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d3cbb0';
  for (const [x, y, r] of [[0.5, 0.36, 20], [0.7, 0.5, 26], [0.55, 0.58, 13], [0.72, 0.33, 10]]) { ctx.beginPath(); ctx.arc(size * x, size * y, r, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 9; i += 1) {
    const x = rand() * size;
    const y = size * (1.9 + rand() * 1.1);
    for (let k = 0; k < 4; k += 1) { ctx.beginPath(); ctx.arc(x + k * 26, y + (k % 2) * -14, 20 + rand() * 12, 0, Math.PI * 2); ctx.fill(); }
  }
  for (let row = 0; row < 2; row += 1) {
    for (let x = -10; x < size; x += 34 + rand() * 22) {
      const w = 34 + rand() * 26;
      const h = 90 + rand() * 150 - row * 50;
      ctx.fillStyle = row ? '#4b6a86' : '#8fb0c6';
      ctx.fillRect(x, tall - h, w, h);
      ctx.fillStyle = row ? '#f7e29a' : '#cfe2ee';
      for (let wy = tall - h + 8; wy < tall - 4; wy += 14) for (let wx = x + 6; wx < x + w - 6; wx += 11) if (rand() < 0.6) ctx.fillRect(wx, wy, 5, 7);
    }
  }
  const texture = finish(canvas, true);
  texture.repeat.set(1, 1 / SKY_STORIES);
  return texture;
}

/** What is behind the wallpaper once the building has left: stars, a ringed planet and a slice of toast. */
export function deepSpace(kit: Kit): THREE.CanvasTexture {
  const w = 1600;
  const h = 480;
  const canvas = kit.canvas2d(w, h);
  const ctx = pen(canvas);
  const rand = makeRng(77);
  const deep = ctx.createLinearGradient(0, 0, 0, h);
  deep.addColorStop(0, '#0d0b33');
  deep.addColorStop(0.6, '#3a1d78');
  deep.addColorStop(1, '#8c2f8f');
  ctx.fillStyle = deep;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 520; i += 1) {
    const r = 0.8 + rand() * rand() * 3.4;
    ctx.fillStyle = ['#ffffff', '#ffe9a8', '#b9d8ff'][i % 3];
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Ringed planets, one at each side so that every view has one.
  for (const [x, y, r, body, ring] of [[1050, 330, 46, 0, 1], [470, 120, 38, 1, 0]]) {
    ctx.fillStyle = body ? '#4fd0c0' : '#ff9d5c';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ring ? '#ffe14a' : '#ffffff';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.8, r * 0.42, -0.35, 0.35, Math.PI - 0.35);
    ctx.stroke();
  }
  // The moon has competition.
  for (const [x, y, size, lean] of [[640, 330, 1, -0.3], [905, 90, 1.25, 0.35], [1290, 170, 0.8, 0.2], [200, 300, 0.8, -0.2]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(lean);
    ctx.scale(size, size);
    for (const [grow, colour] of [[1, 0], [0.82, 1]]) {
      ctx.fillStyle = colour ? '#ffe3a8' : '#b46a2c';
      ctx.beginPath();
      ctx.ellipse(0, -14 * grow, 40 * grow, 28 * grow, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-31 * grow, -14 * grow, 62 * grow, 52 * grow);
    }
    ctx.fillStyle = '#17181c';
    for (const eye of [-11, 11]) { ctx.beginPath(); ctx.arc(eye, 2, 3.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillRect(-8, 14, 16, 3);
    ctx.restore();
  }
  const texture = finish(canvas, true);
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

/** Breaks a line into rows that fit, at the size given on the context. */
function rows(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const out: string[] = [];
  let row = '';
  for (const word of text.split(' ')) {
    const longer = row ? `${row} ${word}` : word;
    if (row && ctx.measureText(longer).width > width) { out.push(row); row = word; } else row = longer;
  }
  if (row) out.push(row);
  return out;
}

/** One agenda paper. The headline is the thing no human may read. */
export function agendaPaper(kit: Kit, headline: string, item: number, report: boolean): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 336);
  const ctx = pen(canvas);
  ctx.fillStyle = report ? '#ffe27a' : '#fffdf4';
  ctx.fillRect(0, 0, 256, 336);
  ctx.fillStyle = report ? '#c4321f' : '#1f3b63';
  ctx.fillRect(0, 0, 256, 46);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 27px ${DISPLAY}`;
  ctx.fillText(report ? 'BIG REPORT' : `ITEM ${item}`, 128, 24, 236);
  ctx.fillStyle = '#17181c';
  let size = 50;
  let lines: string[] = [];
  for (; size > 22; size -= 3) {
    ctx.font = `900 ${size}px ${DISPLAY}`;
    lines = rows(ctx, headline, 232);
    if (lines.length * size * 1.08 < 214 && lines.every((line) => ctx.measureText(line).width <= 234)) break;
  }
  lines.forEach((line, i) => ctx.fillText(line, 128, 166 + (i - (lines.length - 1) / 2) * size * 1.08));
  ctx.fillStyle = 'rgba(23,24,28,0.3)';
  for (let i = 0; i < 3; i += 1) ctx.fillRect(20, 284 + i * 15, i === 2 ? 120 : 216, 6);
  return finish(canvas, true);
}

/** The last paper of the year, printed to be read from the far wall. */
export function annualReport(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(640, 440);
  const ctx = pen(canvas);
  ctx.fillStyle = '#ffe27a';
  ctx.fillRect(0, 0, 640, 440);
  ctx.fillStyle = '#c4321f';
  ctx.fillRect(0, 0, 640, 92);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 58px ${DISPLAY}`;
  ctx.fillText('ANNUAL REPORT', 320, 48, 600);
  ctx.fillStyle = '#17181c';
  ctx.font = `900 122px ${DISPLAY}`;
  ctx.fillText('THE CEO IS', 320, 186, 600);
  ctx.fillText('A PIGEON', 320, 326, 600);
  return finish(canvas, true);
}

/** A framed portrait: the founder, a loaf of bread. */
export function portrait(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(192, 240);
  const ctx = pen(canvas);
  ctx.fillStyle = '#35513f';
  ctx.fillRect(0, 0, 192, 240);
  ctx.fillStyle = '#8c5222';
  ctx.beginPath();
  ctx.ellipse(96, 92, 62, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(48, 90, 96, 86);
  ctx.fillStyle = '#f1cf8d';
  ctx.beginPath();
  ctx.ellipse(96, 94, 50, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(58, 92, 76, 74);
  ctx.fillStyle = '#17181c';
  for (const x of [80, 112]) { ctx.beginPath(); ctx.arc(x, 112, 5, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillRect(82, 136, 28, 4);
  ctx.fillStyle = '#e2b95a';
  ctx.fillRect(26, 192, 140, 32);
  ctx.fillStyle = '#17181c';
  ctx.font = `900 19px ${DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FOUNDER', 96, 209, 130);
  return finish(canvas, true);
}

export function sign(kit: Kit, text: string, paper: string, ink: string, width: number, height: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const ctx = pen(canvas);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${Math.floor(height * 0.62)}px ${DISPLAY}`;
  ctx.fillText(text, width / 2, height * 0.54, width * 0.9);
  return finish(canvas, true);
}

/** Neck feathers: the oily green and purple every city pigeon has. */
export function sheen(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = pen(canvas);
  const rand = makeRng(5);
  const fade = ctx.createLinearGradient(0, 0, 0, 128);
  fade.addColorStop(0, '#5f6f86');
  fade.addColorStop(0.35, '#1f9a78');
  fade.addColorStop(0.65, '#8a4bb0');
  fade.addColorStop(1, '#74839a');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 260; i += 1) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(10,10,40,0.15)';
    ctx.beginPath();
    ctx.arc(rand() * 128, rand() * 128, 3 + rand() * 4, 0, Math.PI);
    ctx.fill();
  }
  return finish(canvas, true);
}
