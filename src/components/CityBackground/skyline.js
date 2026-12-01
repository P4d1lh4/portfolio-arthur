import { rand } from './random';

/**
 * Back-to-front building layers. `height` is a fraction of the world height,
 * `parallax` how much of the camera's descent the layer follows (far = less).
 */
export const LAYER_SHAPES = [
  { speed: 4, height: [0.3, 0.55], cell: 5, widths: [30, 70], gap: [0, 6], parallax: 0.8 },
  { speed: 8, height: [0.36, 0.72], cell: 7, widths: [50, 110], gap: [0, 4], parallax: 0.9 },
  { speed: 12, height: [0.24, 0.6], cell: 9, widths: [70, 150], gap: [0, 0], parallax: 1 },
];

const ANTENNA_HEIGHT = 14;
const ANTENNA_MARGIN = 0.05;

function paintWindow(ctx, win, cell, colors) {
  ctx.fillStyle = win.lit ? colors.window : colors.color;
  ctx.globalAlpha = win.lit ? win.alpha : 1;
  ctx.fillRect(win.x, win.y, cell, Math.round(cell * 1.3));
  ctx.globalAlpha = 1;
}

function windowsFor({ x, top, w, bottom }, cell, lit) {
  const pad = Math.round(cell * 0.55);
  const windows = [];
  for (let wy = top + pad * 2; wy < bottom - cell * 2; wy += cell + pad) {
    for (let wx = x + pad * 2; wx < x + w - cell - pad; wx += cell + pad) {
      windows.push({ x: wx, y: wy, lit: Math.random() < lit, alpha: rand(0.55, 0.95) });
    }
  }
  return windows;
}

/** Pre-renders one seamless-ish strip of buildings, as tall as the whole world. */
export function buildLayer(shape, colors, { tileW, worldH, groundY }) {
  const tile = document.createElement('canvas');
  tile.width = tileW;
  tile.height = worldH;
  const ctx = tile.getContext('2d');
  const windows = [];
  const antennas = [];
  const antennaLine = groundY - worldH * (shape.height[1] - ANTENNA_MARGIN);

  ctx.fillStyle = colors.color;
  for (let x = 0; x < tileW;) {
    const w = Math.min(Math.round(rand(...shape.widths)), tileW - x);
    const top = Math.round(groundY - worldH * rand(...shape.height));
    ctx.fillRect(x, top, w, worldH - top);
    if (top < antennaLine) {
      antennas.push({ x: x + w / 2, y: top - ANTENNA_HEIGHT, phase: rand(0, Math.PI * 2) });
      ctx.fillRect(x + w / 2 - 1, top - ANTENNA_HEIGHT, 2, ANTENNA_HEIGHT);
    }
    windows.push(...windowsFor({ x, top, w, bottom: groundY }, shape.cell, colors.lit));
    x += w + Math.round(rand(...shape.gap));
  }
  windows.forEach((win) => paintWindow(ctx, win, shape.cell, colors));

  const flicker = () => {
    const win = windows[Math.floor(Math.random() * windows.length)];
    if (!win) return;
    win.lit = !win.lit;
    paintWindow(ctx, win, shape.cell, colors);
  };
  return { shape, tile, antennas, flicker };
}

/** Blinking red aircraft lights on the tallest buildings (night only). */
export function drawAntennas(ctx, antennas, { srcY, offsets, seconds }) {
  ctx.fillStyle = '#ff4d4d';
  antennas.forEach((a) => {
    ctx.globalAlpha = Math.max(0, Math.sin(seconds * 2 + a.phase));
    offsets.forEach((dx) => ctx.fillRect(a.x + dx - 1.5, a.y - srcY - 2, 3, 3));
  });
  ctx.globalAlpha = 1;
}
