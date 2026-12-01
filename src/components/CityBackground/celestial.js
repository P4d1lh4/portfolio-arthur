const SUN_RADIUS = 34;
const SUN_RAYS = 12;
const MOON_RADIUS = 24;
/** Crater offsets and sizes as fractions of the moon radius. */
const CRATERS = [
  { x: -0.35, y: -0.2, r: 0.22 },
  { x: 0.28, y: 0.3, r: 0.16 },
  { x: 0.1, y: -0.45, r: 0.1 },
  { x: -0.1, y: 0.42, r: 0.12 },
  { x: 0.45, y: -0.1, r: 0.08 },
];

function halo(ctx, x, y, inner, outer, color) {
  const g = ctx.createRadialGradient(x, y, inner, x, y, outer);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - outer, y - outer, outer * 2, outer * 2);
}

function disc(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Warm sun: wide soft glow, slowly turning faint rays, gradient disc. */
export function drawSun(ctx, x, y, seconds) {
  const r = SUN_RADIUS;
  halo(ctx, x, y, r * 0.8, r * 7, 'rgba(255, 244, 200, 0.55)');

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(seconds * 0.05);
  ctx.fillStyle = 'rgba(255, 236, 170, 0.18)';
  for (let i = 0; i < SUN_RAYS; i += 1) {
    ctx.rotate((Math.PI * 2) / SUN_RAYS);
    ctx.beginPath();
    ctx.moveTo(-r * 0.25, r * 1.1);
    ctx.lineTo(0, r * (2.6 + (i % 2) * 0.8));
    ctx.lineTo(r * 0.25, r * 1.1);
    ctx.fill();
  }
  ctx.restore();

  const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  body.addColorStop(0, '#fffdf2');
  body.addColorStop(0.6, '#ffe89a');
  body.addColorStop(1, '#ffcf5c');
  disc(ctx, x, y, r, body);
}

/** Pale moon: cool halo, shaded disc and a few soft craters. */
export function drawMoon(ctx, x, y) {
  const r = MOON_RADIUS;
  halo(ctx, x, y, r, r * 7, 'rgba(170, 190, 255, 0.22)');
  halo(ctx, x, y, r * 0.9, r * 2.2, 'rgba(240, 236, 220, 0.3)');

  const body = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  body.addColorStop(0, '#fbf8ec');
  body.addColorStop(0.7, '#e6dfc8');
  body.addColorStop(1, '#c9c1a8');
  disc(ctx, x, y, r, body);

  CRATERS.forEach((c) => disc(ctx, x + c.x * r, y + c.y * r, c.r * r, 'rgba(120, 110, 90, 0.16)'));
}
