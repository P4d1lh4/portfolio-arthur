import { rand } from './random';
import { drawSun, drawMoon } from './celestial';

const STAR_COUNT = 90;
const CLOUD_COUNT = 7;
const BIRD_COUNT = 6;
const CLOUD_WRAP = 320;
const PARALLAX = { stars: 0.3, celestial: 0.3, clouds: 0.45, birds: 0.55 };

const makePuffs = () => Array.from({ length: 5 }, (_, i) => ({
  dx: i * 18 - 36 + rand(-4, 4),
  dy: -rand(0, 14) * (i === 0 || i === 4 ? 0.3 : 1),
  r: rand(14, 24),
}));

const spawnBird = (viewW, worldH, scatter) => ({
  x: scatter ? rand(0, viewW) : -rand(40, 700),
  y: rand(worldH * 0.05, worldH * 0.32),
  speed: rand(40, 75),
  size: rand(4, 7),
  phase: rand(0, Math.PI * 2),
});

/** Stars at night; clouds and birds by day. */
export function createSky(palette, viewW, worldH) {
  const day = !palette.night;
  return {
    stars: day ? [] : Array.from({ length: STAR_COUNT }, () => ({
      x: rand(0, viewW), y: rand(0, worldH * 0.5), r: rand(0.4, 1.3), phase: rand(0, Math.PI * 2),
    })),
    clouds: day ? Array.from({ length: CLOUD_COUNT }, () => ({
      x: rand(0, viewW + CLOUD_WRAP), y: rand(worldH * 0.03, worldH * 0.3), speed: rand(5, 14), scale: rand(0.7, 1.5), puffs: makePuffs(),
    })) : [],
    birds: day ? Array.from({ length: BIRD_COUNT }, () => spawnBird(viewW, worldH, true)) : [],
  };
}

export function updateSky(sky, { dt, viewW, worldH }) {
  const birds = sky.birds.map((b) => (b.x > viewW + 40 ? spawnBird(viewW, worldH, false) : { ...b, x: b.x + b.speed * dt }));
  return { ...sky, birds };
}

function drawCelestial(ctx, palette, { viewW, worldH, camY, seconds }) {
  const x = viewW * 0.88;
  const y = worldH * 0.09 - camY * PARALLAX.celestial;
  if (palette.night) drawMoon(ctx, x, y);
  else drawSun(ctx, x, y, seconds);
}

function drawClouds(ctx, clouds, palette, { viewW, camY, seconds }) {
  ctx.fillStyle = palette.cloud;
  clouds.forEach((c) => {
    const x = ((c.x + seconds * c.speed) % (viewW + CLOUD_WRAP)) - CLOUD_WRAP / 2;
    const y = c.y - camY * PARALLAX.clouds;
    ctx.beginPath();
    c.puffs.forEach((p) => {
      ctx.moveTo(x + p.dx * c.scale + p.r * c.scale, y + p.dy * c.scale);
      ctx.arc(x + p.dx * c.scale, y + p.dy * c.scale, p.r * c.scale, 0, Math.PI * 2);
    });
    ctx.fill();
  });
}

function drawBirds(ctx, birds, palette, { camY, seconds }) {
  ctx.strokeStyle = palette.bird;
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  birds.forEach((b) => {
    const y = b.y - camY * PARALLAX.birds;
    const flap = Math.sin(seconds * 9 + b.phase) * b.size * 0.6;
    ctx.beginPath();
    ctx.moveTo(b.x - b.size, y - flap);
    ctx.quadraticCurveTo(b.x - b.size / 2, y - b.size * 0.2, b.x, y);
    ctx.quadraticCurveTo(b.x + b.size / 2, y - b.size * 0.2, b.x + b.size, y - flap);
    ctx.stroke();
  });
}

export function drawSky(ctx, sky, palette, view) {
  const { viewW, viewH, worldH, camY, seconds } = view;
  const gradient = ctx.createLinearGradient(0, -camY, 0, worldH - camY);
  palette.sky.forEach((color, i) => gradient.addColorStop(i / (palette.sky.length - 1), color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, viewW, viewH);

  ctx.fillStyle = '#fff';
  sky.stars.forEach((s) => {
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(seconds * 1.2 + s.phase);
    ctx.fillRect(s.x, s.y - camY * PARALLAX.stars, s.r, s.r);
  });
  ctx.globalAlpha = 1;

  drawCelestial(ctx, palette, view);
  drawClouds(ctx, sky.clouds, palette, view);
  drawBirds(ctx, sky.birds, palette, view);
}
