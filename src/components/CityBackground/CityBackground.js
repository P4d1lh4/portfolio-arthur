import React, { useEffect, useRef } from 'react';
import { PALETTES } from './palettes';
import { LAYER_SHAPES, buildLayer, drawAntennas } from './skyline';
import { createSky, updateSky, drawSky } from './sky';
import { STREET_HEIGHT, createStreet, updateStreet, drawStreet } from './street';
import './CityBackground.css';

/** The world is this many screens tall; scrolling the page moves the camera down it. */
const WORLD_HEIGHT_RATIO = 2;
const MIN_TILE_WIDTH = 1400;
const FLICKER_CHANCE = 0.6;
const SCROLL_EASE = 6;
const MAX_FRAME_DT = 0.05;
const STREET_REVEAL_START = 0.85;
const REBUILD_HEIGHT_DELTA = 150;
const NEAR_SPEED = LAYER_SHAPES[LAYER_SHAPES.length - 1].speed;

const readTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const scrollProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
};

/** @returns {(seconds: number, dt: number, progress: number) => void} renders one frame */
function createScene(canvas) {
  const palette = PALETTES[readTheme()];
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;
  canvas.width = viewW * dpr;
  canvas.height = viewH * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const worldH = Math.round(viewH * WORLD_HEIGHT_RATIO);
  const groundY = worldH - STREET_HEIGHT;
  const tileW = Math.max(viewW, MIN_TILE_WIDTH);
  const layers = LAYER_SHAPES.map((shape, i) => buildLayer(shape, palette.layers[i], { tileW, worldH, groundY }));
  let sky = createSky(palette, viewW, worldH);
  let street = createStreet(palette, { viewW, drift: 0 });

  const drawLayers = (camY, seconds) => layers.forEach(({ shape, tile, antennas }) => {
    const srcY = camY * shape.parallax;
    const offset = (seconds * shape.speed) % tileW;
    const offsets = [-offset, tileW - offset];
    offsets.forEach((dx) => ctx.drawImage(tile, 0, srcY, tileW, viewH, dx, 0, tileW, viewH));
    if (palette.night) drawAntennas(ctx, antennas, { srcY, offsets, seconds });
  });

  return (seconds, dt, progress) => {
    const camY = progress * (worldH - viewH);
    const drift = seconds * NEAR_SPEED;
    sky = updateSky(sky, { dt, viewW, worldH });
    drawSky(ctx, sky, palette, { viewW, viewH, worldH, camY, seconds });
    drawLayers(camY, seconds);

    const streetY = groundY - camY;
    street = updateStreet(street, palette, { dt, viewW, drift });
    if (streetY < viewH) drawStreet(ctx, street, palette, { y: streetY, viewW, drift, seconds });

    if (palette.night && Math.random() < FLICKER_CHANCE) {
      layers[Math.floor(Math.random() * layers.length)].flicker();
    }
  };
}

/**
 * Animated city behind the whole page: night skyline in the dark theme, daytime
 * with clouds and birds in the light one. Scrolling descends to the street.
 */
export default function CityBackground() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let render = createScene(canvasRef.current);
    let size = { w: window.innerWidth, h: window.innerHeight };
    let progress = scrollProgress();
    let frame = 0;
    const start = performance.now();
    let last = start;

    const reveal = (p) => {
      const amount = Math.max(0, (p - STREET_REVEAL_START) / (1 - STREET_REVEAL_START));
      rootRef.current?.style.setProperty('--street', amount.toFixed(3));
    };
    const renderStill = () => {
      progress = scrollProgress();
      reveal(progress);
      render(0, 0, progress);
    };
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, MAX_FRAME_DT);
      last = now;
      progress += (scrollProgress() - progress) * Math.min(1, dt * SCROLL_EASE);
      reveal(progress);
      render((now - start) / 1000, dt, progress);
      frame = requestAnimationFrame(loop);
    };
    const rebuild = () => {
      render = createScene(canvasRef.current);
      if (reduceMotion) renderStill();
    };
    const onResize = () => {
      const next = { w: window.innerWidth, h: window.innerHeight };
      if (next.w === size.w && Math.abs(next.h - size.h) < REBUILD_HEIGHT_DELTA) return;
      size = next;
      rebuild();
    };

    const themeObserver = new MutationObserver(rebuild);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', onResize);
    if (reduceMotion) {
      renderStill();
      window.addEventListener('scroll', renderStill, { passive: true });
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', renderStill);
    };
  }, []);

  return (
    <div ref={rootRef} className="city-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="city-bg__canvas" />
      <div className="city-bg__veil" />
    </div>
  );
}
