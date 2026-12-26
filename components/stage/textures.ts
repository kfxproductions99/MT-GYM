import * as THREE from "three";

/**
 * Procedural textures generated on a 2D canvas at runtime for MT GYM's
 * deep-black, midnight-navy, and electric-blue 3D stage.
 */

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finish(canvas: HTMLCanvasElement, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Midnight-navy conditioning track with electric-blue yard markers. */
export function createTurfTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(42);

  ctx.fillStyle = "#0b162b";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6000; i++) {
    const b = 45 + Math.floor(rand() * 55);
    ctx.fillStyle = `rgba(${Math.floor(b * 0.2)},${Math.floor(b * 0.55)},${b + 35},0.32)`;
    ctx.fillRect(rand() * size, rand() * size, 1, 2 + rand() * 3);
  }
  ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
  ctx.fillRect(0, size - 6, size, 3);

  return finish(canvas, 1, 9);
}

/** Heavy-duty black athletic gym rubber flooring with subtle blue/slate flecks. */
export function createRubberFloorTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(19);

  ctx.fillStyle = "#080b12";
  ctx.fillRect(0, 0, size, size);

  const tiles = 4;
  const tileSize = size / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      ctx.strokeStyle = "rgba(18, 30, 56, 0.65)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x * tileSize, y * tileSize, tileSize, tileSize);
    }
  }

  for (let i = 0; i < 3200; i++) {
    const blue = rand() > 0.75;
    ctx.fillStyle = blue ? "rgba(0, 163, 255, 0.14)" : "rgba(148, 163, 184, 0.08)";
    ctx.fillRect(rand() * size, rand() * size, 1.5, 1.5);
  }

  return finish(canvas, 10, 26);
}

/** Matte midnight-navy ribbed feature wall panels. */
export function createAcousticPanelTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);

  ctx.fillStyle = "#09101f";
  ctx.fillRect(0, 0, size, size);

  const slats = 12;
  const w = size / slats;
  for (let i = 0; i < slats; i++) {
    ctx.fillStyle = "#0f1a33";
    ctx.fillRect(i * w + 3, 0, w - 6, size);
    ctx.fillStyle = "rgba(0, 163, 255, 0.08)";
    ctx.fillRect(i * w + 3, 0, 1.5, size);
  }
  return finish(canvas, 3, 2);
}

/** Electric-blue LED dot matrix pillar texture. */
export function createLedDotTexture(): THREE.CanvasTexture {
  const w = 64;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(5);
  ctx.fillStyle = "#04070e";
  ctx.fillRect(0, 0, w, h);
  for (let y = 4; y < h; y += 9) {
    for (let x = 4; x < w; x += 9) {
      if (rand() < 0.35 + (1 - y / h) * 0.3) continue;
      ctx.fillStyle = `rgba(${Math.floor(rand() * 40)},${155 + Math.floor(rand() * 80)},255,${0.55 + rand() * 0.45})`;
      ctx.fillRect(x, y, 4, 4);
    }
  }
  return finish(canvas, 1, 1);
}

/** Glowing electric-blue MT GYM wall sign texture rendered procedurally. */
export function createMTLogoTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);

  ctx.fillStyle = "#060b16";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#00a3ff";
  ctx.lineWidth = 4;
  ctx.shadowColor = "#00a3ff";
  ctx.shadowBlur = 18;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  ctx.fillStyle = "#f4f7fb";
  ctx.font = "900 108px Impact, Arial Narrow, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MT GYM", w / 2, h / 2 - 12);

  ctx.shadowBlur = 10;
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 22px monospace";
  ctx.fillText("BUILD YOUR STRONGER SELF", w / 2, h / 2 + 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
