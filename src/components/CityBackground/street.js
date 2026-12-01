import { rand, pick } from './random';

export const STREET = { back: 14, road: 58, front: 26 };
export const STREET_HEIGHT = STREET.back + STREET.road + STREET.front;

const CAR_COUNT = 8;
const LANES = [{ dir: -1, baseline: 24 }, { dir: 1, baseline: 52 }];
const LAMP_SPACING = 180;
const LAMP_HEIGHT = 46;
const OFFSCREEN = 80;
const BEAM_LENGTH = 90;

/*
 * Cars and people live in world x; the street drifts left with the nearest
 * building layer, so screen x = world x - drift.
 */
const spawnX = (dir, viewW, drift, scatter) => {
  if (scatter) return drift + rand(-OFFSCREEN, viewW + OFFSCREEN);
  return drift + (dir > 0 ? -rand(OFFSCREEN, 500) : viewW + rand(OFFSCREEN, 500));
};

const spawnCar = (lane, palette, view, scatter) => ({
  lane, w: Math.round(rand(40, 58)), speed: rand(70, 140), color: pick(palette.carBodies),
  x: spawnX(lane.dir, view.viewW, view.drift, scatter),
});

const spawnPerson = (palette, view, scatter) => {
  const dir = Math.random() < 0.5 ? -1 : 1;
  return {
    dir, speed: rand(18, 34), h: rand(15, 19), phase: rand(0, Math.PI * 2),
    color: pick(palette.clothes), skin: pick(palette.skin),
    x: spawnX(dir, view.viewW, view.drift, scatter),
  };
};

const isOffscreen = (screenX, dir, viewW) => (dir > 0 ? screenX > viewW + OFFSCREEN : screenX < -OFFSCREEN * 2);

export function createStreet(palette, view) {
  return {
    cars: Array.from({ length: CAR_COUNT }, (_, i) => spawnCar(LANES[i % LANES.length], palette, view, true)),
    people: Array.from({ length: palette.people }, () => spawnPerson(palette, view, true)),
  };
}

export function updateStreet(street, palette, { dt, viewW, drift }) {
  const view = { viewW, drift };
  return {
    cars: street.cars.map((c) => (isOffscreen(c.x - drift, c.lane.dir, viewW)
      ? spawnCar(c.lane, palette, view, false)
      : { ...c, x: c.x + c.lane.dir * c.speed * dt })),
    people: street.people.map((p) => (isOffscreen(p.x - drift, p.dir, viewW)
      ? spawnPerson(palette, view, false)
      : { ...p, x: p.x + p.dir * p.speed * dt })),
  };
}

function fillRound(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.fill();
}

function drawBeam(ctx, front, dir, baseY) {
  const beam = ctx.createLinearGradient(front, 0, front + dir * BEAM_LENGTH, 0);
  beam.addColorStop(0, 'rgba(255, 230, 160, 0.45)');
  beam.addColorStop(1, 'rgba(255, 230, 160, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(front, baseY - 11);
  ctx.lineTo(front + dir * BEAM_LENGTH, baseY - 18);
  ctx.lineTo(front + dir * BEAM_LENGTH, baseY + 4);
  ctx.lineTo(front, baseY - 5);
  ctx.fill();
}

function drawCar(ctx, car, x, baseY, night) {
  const { w, lane: { dir } } = car;
  const front = dir > 0 ? x + w : x;
  const rear = dir > 0 ? x : x + w;
  if (night) drawBeam(ctx, front, dir, baseY);

  ctx.fillStyle = car.color;
  fillRound(ctx, x, baseY - 14, w, 11, 4);
  fillRound(ctx, x + w * 0.24, baseY - 22, w * 0.5, 10, 4);
  ctx.fillStyle = night ? 'rgba(255, 214, 150, 0.35)' : 'rgba(190, 225, 250, 0.9)';
  ctx.fillRect(x + w * 0.29, baseY - 20, w * 0.4, 5);

  ctx.fillStyle = '#111';
  [0.22, 0.78].forEach((at) => {
    ctx.beginPath();
    ctx.arc(x + w * at, baseY - 3, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = night ? '#fff3c4' : '#fff8dd';
  ctx.fillRect(front - (dir > 0 ? 3 : 0), baseY - 12, 3, 3);
  ctx.fillStyle = '#ff3b3b';
  ctx.fillRect(rear - (dir > 0 ? 0 : 3), baseY - 12, 3, 3);
}

function drawPerson(ctx, person, x, baseY, palette, seconds) {
  const { h } = person;
  const swing = Math.sin(seconds * person.speed * 0.35 + person.phase) * 3;
  const hip = baseY - h * 0.45;
  ctx.strokeStyle = palette.legs;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, hip);
  ctx.lineTo(x + swing, baseY);
  ctx.moveTo(x, hip);
  ctx.lineTo(x - swing, baseY);
  ctx.stroke();
  ctx.fillStyle = person.color;
  fillRound(ctx, x - 2.5, hip - h * 0.38, 5, h * 0.4, 2);
  ctx.fillStyle = person.skin;
  ctx.beginPath();
  ctx.arc(x, hip - h * 0.38 - 3.2, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawLamps(ctx, palette, { y, viewW, drift }) {
  const baseY = y + STREET.back;
  for (let x = -(drift % LAMP_SPACING); x < viewW + LAMP_SPACING; x += LAMP_SPACING) {
    if (palette.night) {
      const glow = ctx.createRadialGradient(x + 8, baseY - LAMP_HEIGHT, 2, x + 8, baseY - LAMP_HEIGHT, 70);
      glow.addColorStop(0, 'rgba(255, 210, 140, 0.35)');
      glow.addColorStop(1, 'rgba(255, 210, 140, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 62, baseY - LAMP_HEIGHT - 70, 140, 140 + STREET.road);
    }
    ctx.fillStyle = palette.lamp;
    ctx.fillRect(x, baseY - LAMP_HEIGHT, 2, LAMP_HEIGHT);
    ctx.fillRect(x, baseY - LAMP_HEIGHT, 12, 2);
    ctx.fillStyle = palette.night ? '#ffe2a8' : palette.lamp;
    ctx.fillRect(x + 7, baseY - LAMP_HEIGHT + 2, 6, 2);
  }
}

/** Sidewalks, road, lamps, traffic in both directions and pedestrians. */
export function drawStreet(ctx, street, palette, view) {
  const { y, viewW, drift, seconds } = view;
  const roadY = y + STREET.back;
  const frontY = roadY + STREET.road;

  ctx.fillStyle = palette.sidewalk;
  ctx.fillRect(0, y, viewW, STREET.back);
  ctx.fillStyle = palette.road;
  ctx.fillRect(0, roadY, viewW, STREET.road);
  drawLamps(ctx, palette, view);

  ctx.fillStyle = palette.lane;
  for (let x = -(drift % 40); x < viewW; x += 40) ctx.fillRect(x, roadY + STREET.road / 2 - 1, 22, 2);

  street.cars.forEach((car) => drawCar(ctx, car, car.x - drift, roadY + car.lane.baseline, palette.night));

  ctx.fillStyle = palette.sidewalk;
  ctx.fillRect(0, frontY, viewW, STREET.front);
  ctx.fillStyle = palette.curb;
  ctx.fillRect(0, frontY, viewW, 2);
  street.people.forEach((p) => drawPerson(ctx, p, p.x - drift, frontY + STREET.front - 5, palette, seconds));
}
